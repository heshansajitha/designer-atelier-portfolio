---
title: "Ledgerline Payouts Redesign"
summary: "A dense admin table became a payout workspace that answers how much is available and what needs attention."
client: "Ledgerline"
year: "2024"
role: "Lead Product Designer"
categories: ["Product UX", "Redesigns"]
featured: true
order: 1
impactMetric: "Failed payouts resolved 2.1x faster"
cover: "/images/ui-fintech-desktop.jpg"
mobile: "/images/ui-fintech-mobile.jpg"
beforeImage: "/images/redesign-before-1.jpg"
afterImage: "/images/redesign-after-1.jpg"
critiqueImage: "/images/redesign-after-1.jpg"
hotspots:
  - { x: 20, y: 24, label: "Balance leads", rationale: "Finance leads opened the page to check available funds, which was one of six equal tiles.", impact: "The answer is visible without scanning" }
  - { x: 90, y: 7.8, label: "One primary action", rationale: "Eleven toolbar buttons competed with each other. Bulk and export tools moved into row and page menus.", impact: "Send payout is unambiguous" }
  - { x: 88.5, y: 27.6, label: "Exceptions surface", rationale: "Failures were encoded as a numeric status flag inside the table.", impact: "Problems get a labelled route to a fix" }
  - { x: 68, y: 65, label: "Words, not codes", rationale: "Status flags 0, 1 and 2 became In transit, Paid and Failed.", impact: "No legend needed" }
palette:
  - { name: "Vault", hex: "#0B3B2E", on: "#FFFFFF", pantone: "3302 C" }
  - { name: "Mint", hex: "#BFE8D4", on: "#0B3B2E", pantone: "566 C" }
  - { name: "Paper", hex: "#F7F6F2", on: "#141413" }
  - { name: "Signal", hex: "#FACC15", on: "#141413" }
typography: { heading: "Instrument Serif", body: "Plus Jakarta Sans", headingStack: "serif", bodyStack: "sans" }
spacing:
  - { token: "space-inline", value: 16 }
  - { token: "space-block", value: 32 }
  - { token: "space-section", value: 64 }
---

## Research discovery

Seven interviews with finance leads and a month of support tickets showed the same two questions: how much can I send, and did anything fail?

## Wireframe exploration

Three layouts were tested in grey. A card dashboard looked tidy but split the balance from the action. A ledger with a summary band won.

| Layout | Time to find balance | Kept |
| --- | --- | --- |
| Six tiles | Slow | No |
| Card dashboard | Medium | No |
| Summary band and ledger | Fast | Yes |

## Visual system

```tokens
color-vault: #0B3B2E
color-mint: #BFE8D4
radius-control: 3px
type-amount: tabular-nums
```

## Measurable outcome

> [!NOTE] Figures in this sample study are illustrative. Replace them with your own measurements.

Median time to resolve a failed payout fell by half in the sample measurement window.
