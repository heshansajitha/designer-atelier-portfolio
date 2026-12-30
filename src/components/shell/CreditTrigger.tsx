"use client";

export function CreditTrigger() {
  return (
    <button
      type="button"
      className="utility"
      aria-label="Template Architecture & Credits"
      title="Template Architecture & Credits"
      onClick={() => window.dispatchEvent(new Event("atelier:credits"))}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 4 1.5 8 5 12M11 4l3.5 4L11 12M9.2 3 6.8 13" />
      </svg>
    </button>
  );
}
