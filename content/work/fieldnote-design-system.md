---
title: "Fieldnote Design System"
summary: "A token-first system that gave four product surfaces one type scale, one colour logic and documented states."
client: "Fieldnote"
year: "2023"
role: "Design Systems Designer"
categories: ["Design Systems"]
featured: false
order: 3
impactMetric: "Design System Unified Across 4 Apps"
cover: "/images/brand-system-2.jpg"
gallery:
  - { src: "/images/brand-icons.jpg", alt: "Fieldnote Design System: icon grid study", width: 1200, height: 900 }
palette:
  - { name: "Ink", hex: "#141413", on: "#FFFFFF" }
  - { name: "Cobalt", hex: "#1D4ED8", on: "#FFFFFF" }
  - { name: "Mat", hex: "#EFECE6", on: "#57534E" }
typography: { heading: "Instrument Serif", body: "Plus Jakarta Sans", headingStack: "serif", bodyStack: "sans" }
spacing:
  - { token: "space-1", value: 4 }
  - { token: "space-2", value: 8 }
  - { token: "space-4", value: 16 }
  - { token: "space-8", value: 32 }
---

## The problem

Four applications had drifted into eleven greys and three button heights.

## Approach

Tokens were named by purpose, not by value, so themes could change without renaming.

```tokens
text-primary: #141413
text-link: #1D4ED8
surface-mat: #EFECE6
ratio-type: 1.250
```

## Outcome

One library, a contribution guide and a monthly review with engineering.
