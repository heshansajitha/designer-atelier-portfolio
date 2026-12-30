---
title: "Name colour by purpose, not by paint"
thesis: "A token called blue-600 tells you nothing about when to use it."
date: 2025-03-18
topic: "Systems"
tags: ["Tokens", "Handoff"]
featured: true
cover: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=70"
---

Most palettes are named after what they look like. That works until the first theme change.

## Start from the job

Ask what a colour does: primary text, link, hairline, status. Then give it that name.

```tokens
text-primary: #141413
text-muted: #57534E
link: #1D4ED8
signal: #FACC15
```

## Check pairs, not swatches

| Pair | Ratio | Use |
| --- | --- | --- |
| Ink on paper | 16.9:1 | Body |
| Cobalt on paper | 6.1:1 | Links |
| Ink on amber | 12:1 | Highlights |

> [!TIP] Test the pair in the component, at the size it will ship.

## Specimen

![Type and colour specimen](/images/brand-system-2.jpg)

### What changes in dark mode

Only values change. Names stay, so engineers do not touch a single component.
