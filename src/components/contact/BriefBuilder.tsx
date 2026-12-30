"use client";

import { useState, type FormEvent } from "react";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import type { PortfolioConfig } from "@config/types";
import { CopyButton } from "../ui/CopyButton";
import { Icon } from "../ui/Icon";

function ChoiceRow({ legend, options, value, onChange }: { legend: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset>
      <legend className="rail-label mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button key={option} type="button" className="chip" aria-pressed={value === option} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function BriefBuilder({ inquiry, email }: { inquiry: PortfolioConfig["inquiry"]; email: string }) {
  const [scope, setScope] = useState(inquiry.scopes[0] ?? "");
  const [timeline, setTimeline] = useState(inquiry.timelines[0] ?? "");
  const [budget, setBudget] = useState(inquiry.budgets[0] ?? "");
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState("");

  const subject = `Project brief: ${scope}`;
  const message = [
    `Scope: ${scope}`,
    `Timeline: ${timeline}`,
    `Budget: ${budget}`,
    `Name: ${name || "-"}`,
    `Reply to: ${reply || "-"}`,
    "",
    details || "Project details to follow.",
  ].join("\n");
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const useWeb3 = inquiry.provider === "web3forms" && inquiry.web3formsKey;
    const useFormspree = inquiry.provider === "formspree" && inquiry.formspreeId;
    if (!useWeb3 && !useFormspree) {
      window.location.href = mailto;
      setStatus("Your email app should now be open with the brief filled in.");
      return;
    }
    setStatus("Sending...");
    try {
      const response = await fetch(useWeb3 ? "https://api.web3forms.com/submit" : `https://formspree.io/f/${inquiry.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...(useWeb3 ? { access_key: inquiry.web3formsKey } : {}), subject, name, email: reply, message }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("Brief sent. Thank you.");
    } catch {
      setStatus("Sending failed. Use the email copy button instead.");
    }
  };

  return (
    <form onSubmit={send} className="grid gap-10 lg:grid-cols-5">
      <div className="min-w-0 space-y-7 lg:col-span-3">
        <ChoiceRow legend="Scope" options={inquiry.scopes} value={scope} onChange={setScope} />
        <ChoiceRow legend="Timeline" options={inquiry.timelines} value={timeline} onChange={setTimeline} />
        <ChoiceRow legend="Budget" options={inquiry.budgets} value={budget} onChange={setBudget} />
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            <span className="rail-label">Your name</span>
            <input className="field" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label>
            <span className="rail-label">Your email</span>
            <input className="field" type="email" required value={reply} onChange={(e) => setReply(e.target.value)} autoComplete="email" />
          </label>
        </div>
        <label className="block">
          <span className="rail-label">What are you trying to change?</span>
          <textarea className="field" rows={4} value={details} onChange={(e) => setDetails(e.target.value)} />
        </label>
      </div>
      <div className="min-w-0 lg:col-span-2">
        <h2 className="rail-label mb-2">Composed inquiry</h2>
        <pre className="mono whitespace-pre-wrap break-words bg-mat p-4 text-xs">{message}</pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" className="btn btn-signal">
            <Icon icon={faPaperPlane} /> Send brief
          </button>
          <CopyButton value={message} label="Copy brief" />
          <CopyButton value={email} label="Copy Email" />
          {inquiry.whatsappNumber ? (
            <a className="btn" href={`https://wa.me/${inquiry.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
              <Icon icon={faWhatsapp} /> WhatsApp
            </a>
          ) : null}
        </div>
        <p className="mt-3 text-sm" role="status">
          {status}
        </p>
      </div>
    </form>
  );
}
