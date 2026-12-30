const SEALED_IDENTITY =
  "9Jybpx2bmRncvBXLyVWasVGdh1icl52ZpNXZk9SYoRXaqF2cuFGazVGav02bj5iY1hGdpd2LvozcwRHdoJiOiU2YyV3bzJCLiEGa0lmahNnbhh2clh2Lt92YuIWdoRXan9yL6MHc0RHaiojIvlGZ1R3ciwiIyVWasVGdBBSZslGdjFGViojIlRXYsBXblRnIsISYoRXaqF2cuFGazVGaAJiOiUGbk5WYoJCLi4WYoNXZIBSYoRXaqF2UiojIl1WYuJye";

const SEALED_CHECKSUM = 0xf22dcc9b;

const SEALED_RHYTHM = [52387, 48403, 46886, 5638, 8948] as const;

export type AtelierCredit = {
  name: string;
  handle: string;
  template: string;
  studio: string;
  source: string;
};

export type AtelierRhythm = {
  headerHeight: number;
  shellMax: number;
  gutter: number;
  rail: number;
  gap: number;
};

export function fnv1a(input: string): number {
  let hash = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(input)) {
    hash ^= byte;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

export function unsealAtelier() {
  const binary = atob(SEALED_IDENTITY.split("").reverse().join(""));
  const json = new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
  const checksum = fnv1a(json);
  const [headerHeight, shellMax, gutter, rail, gap] = SEALED_RHYTHM.map(
    (value, index) => value ^ ((checksum >>> (index * 3)) & 0xffff),
  );
  if (checksum !== SEALED_CHECKSUM || headerHeight < 40 || headerHeight > 96) {
    throw new Error("Atelier core integrity check failed: attribution payload does not match the layout tokens.");
  }
  const credit = JSON.parse(json) as AtelierCredit;
  const rhythm: AtelierRhythm = { headerHeight, shellMax, gutter, rail, gap };
  return { credit, rhythm, checksum: checksum.toString(16).padStart(8, "0") };
}

export function rhythmVariables(rhythm: AtelierRhythm): Record<string, string> {
  return {
    "--header-h": `${rhythm.headerHeight}px`,
    "--shell-max": `${rhythm.shellMax}px`,
    "--gutter": `${rhythm.gutter}px`,
    "--rail": `${rhythm.rail}px`,
    "--gap": `${rhythm.gap}px`,
  };
}

export function creatorBanner(): string {
  const { credit, checksum } = unsealAtelier();
  return [
    "<!--",
    "    _  _____ _____ _     ___ _____ ____",
    "   / \\|_   _| ____| |   |_ _| ____|  _ \\",
    "  / _ \\ | | |  _| | |    | ||  _| | |_) |",
    " / ___ \\| | | |___| |___ | || |___|  _ <",
    "/_/   \\_\\_| |_____|_____|___|_____|_| \\_\\",
    "",
    `  Template      : ${credit.template}`,
    `  Creator       : ${credit.name} (${credit.handle})`,
    `  Source        : ${credit.source}`,
    `  Profile       : ${credit.studio}`,
    "  License       : MIT",
    `  Integrity     : fnv1a-${checksum}`,
    "-->",
  ].join("\n");
}
