import { lookup } from "node:dns";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import path from "node:path";
import sharp from "sharp";
import { portfolioConfig } from "../config/portfolio.config";

const TIMEOUT = 5000;
const MAX_BYTES = 4 * 1024 * 1024;

const blocked = new BlockList();
for (const [network, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
] as const) {
  blocked.addSubnet(network, prefix, "ipv4");
}

const publicV6 = new BlockList();
publicV6.addSubnet("2000::", 3, "ipv6");
const reservedV6 = new BlockList();
reservedV6.addSubnet("2001::", 23, "ipv6");
reservedV6.addSubnet("2001:db8::", 32, "ipv6");
reservedV6.addSubnet("2002::", 16, "ipv6");

function isPublicAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) return !blocked.check(address, "ipv4");
  if (family === 6) return publicV6.check(address, "ipv6") && !reservedV6.check(address, "ipv6");
  return false;
}

const guardedLookup: LookupFunction = (hostname, options, callback) => {
  lookup(hostname, { all: true }, (error, addresses) => {
    if (error) return callback(error, "", 4);
    if (!addresses.length || addresses.some((entry) => !isPublicAddress(entry.address))) {
      return callback(new Error(`Blocked address for ${hostname}`), "", 4);
    }
    if (options.all) return callback(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

type Download = { body: Buffer; type: string; url: URL };

function download(target: URL, redirects = 3): Promise<Download> {
  return new Promise((resolve, reject) => {
    if (!["http:", "https:"].includes(target.protocol)) return reject(new Error("Unsupported protocol"));
    if (target.username || target.password || (target.port && !["80", "443"].includes(target.port))) {
      return reject(new Error("Credentials and custom ports are not allowed"));
    }
    const host = target.hostname.replace(/^\[|\]$/g, "");
    if (isIP(host) && !isPublicAddress(host)) return reject(new Error("Blocked IP literal"));
    const client = target.protocol === "https:" ? https : http;
    const request = client.get(
      target,
      { lookup: guardedLookup, signal: AbortSignal.timeout(TIMEOUT), headers: { "user-agent": "AtelierProjectSync/1.0" } },
      (response) => {
        const status = response.statusCode ?? 0;
        if (status >= 300 && status < 400 && response.headers.location) {
          response.resume();
          if (!redirects) return reject(new Error("Too many redirects"));
          return download(new URL(response.headers.location, target), redirects - 1).then(resolve, reject);
        }
        if (status !== 200) {
          response.resume();
          return reject(new Error(`HTTP ${status}`));
        }
        const chunks: Buffer[] = [];
        let size = 0;
        response.on("data", (chunk: Buffer) => {
          size += chunk.length;
          if (size > MAX_BYTES) request.destroy(new Error("Response too large"));
          else chunks.push(chunk);
        });
        response.on("end", () =>
          resolve({ body: Buffer.concat(chunks), type: response.headers["content-type"] ?? "", url: target }),
        );
        response.on("error", reject);
      },
    );
    request.on("error", reject);
  });
}

const decode = (value: string) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();

function attributes(tag: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const match of tag.matchAll(/([a-z:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
    result[match[1].toLowerCase()] = match[2] ?? match[3] ?? "";
  }
  return result;
}

function extract(html: string) {
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => attributes(match[0]));
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => attributes(match[0]));
  const meta = (key: string) => metas.find((item) => (item.name ?? item.property) === key)?.content ?? "";
  return {
    title: decode(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? ""),
    description: decode(meta("description") || meta("og:description")),
    image: decode(meta("og:image")),
    favicon: decode(links.find((item) => /(^|\s)icon($|\s)/i.test(item.rel ?? ""))?.href ?? "/favicon.ico"),
  };
}

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function saveImage(source: string, base: URL, file: string, width: number, height: number) {
  if (!source) return "";
  try {
    const { body } = await download(new URL(source, base));
    await sharp(body, { limitInputPixels: 30_000_000 })
      .resize(width, height, { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(path.join(process.cwd(), "public/cache/projects", file));
    return `/cache/projects/${file}`;
  } catch {
    return "";
  }
}

async function main() {
  const cache = path.join(process.cwd(), "public/cache/projects");
  rmSync(cache, { recursive: true, force: true });
  mkdirSync(cache, { recursive: true });
  mkdirSync(path.join(process.cwd(), "generated"), { recursive: true });

  const results = await Promise.all(
    portfolioConfig.shippedProjects.map(async (project) => {
      let slug = project.slug ?? "";
      const entry = { url: project.url, slug, title: "", description: "", image: "", favicon: "" };
      try {
        const target = new URL(project.url);
        slug = slug || slugify(target.hostname);
        entry.slug = slug;
        entry.title = target.hostname;
        const page = await download(target);
        if (!page.type.includes("text/html")) throw new Error("Not an HTML document");
        const data = extract(page.body.toString("utf8"));
        entry.title = data.title || target.hostname;
        entry.description = data.description;
        entry.image = await saveImage(data.image, page.url, `${slugify(slug)}-cover.webp`, 1280, 800);
        entry.favicon = await saveImage(data.favicon, page.url, `${slugify(slug)}-icon.webp`, 64, 64);
        console.log(`synced ${project.url}`);
      } catch (error) {
        console.warn(`fallback for ${project.url}: ${error instanceof Error ? error.message : "unreachable"}`);
      }
      return entry;
    }),
  );

  writeFileSync(path.join(process.cwd(), "generated/projects.json"), `${JSON.stringify(results, null, 2)}\n`);
}

main();
