---
title: "The input contract nobody documents: making a FOMO TFLite model detect anything"
date: "2026-04"
system: "paamb"
draft: true
---

<!-- SCAFFOLD — Gautham writes the body (~400 words). No prose here is final.
     Facts already verified (R1): deployed model is FOMO/MobileNetV2 TFLite,
     grayscale [1,96,96,1] INT8, softmax head. YOLOv8 was evaluated only. -->

## The symptom

<!-- [GAUTHAM: model runs, no detections, no errors] -->

## The hunt

<!-- [GAUTHAM: what you instrumented; what finally exposed the contract mismatch] -->

## The contract

<!-- [GAUTHAM: shape, dtype, quantization, softmax head — and where each bit hid] -->

## Takeaway
