---
layout: presentation
title: 'MIO: Multiverse Debugging in the Face of Input/Output'
date: 2025-10-17
venue: OOPSLA 2025
type: Conference
venueUrl: https://2025.splashcon.org/track/OOPSLA
city: Singapore
description: What happens when you rewind a program that has already interacted with the physical world?
slides: https://tolauwae.github.io/oopsla25/
image: /presentations/oopsla25.png
paper: https://doi.org/10.1145/3763136
---

Multiverse debugging lets developers explore alternative execution paths, but input and output can lead existing debuggers to show program states that cannot occur in a real execution. MIO extends multiverse debugging to support input and output while exploring only reachable states. Its prototype builds on the WARDuino WebAssembly virtual machine and demonstrates the approach on an ESP32 microcontroller.
