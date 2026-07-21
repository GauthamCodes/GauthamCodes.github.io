---
title: "The input contract nobody documents: making a FOMO TFLite model detect anything"
date: "2026-04"
summary: "The PAAMB defect model ran without error and detected nothing — a silent input-contract mismatch, not a broken network."
system: "paamb"
draft: true
---

<!-- DRAFT for review — prose drafted from the approved PAAMB case study
     (WHAT BROKE). R1: deployed model is FOMO/MobileNetV2 TFLite, grayscale
     [1,96,96,1] INT8, softmax head; a teammate trained it, my part was the
     integration. Keep draft:true until Gautham approves; edit freely. -->

## The symptom

The PAAMB dashboard streamed video, the gait controls worked, and the
defect-detection model loaded without complaint. It just never detected
anything. No crash, no exception, no warning in the Flask logs — every frame came
back clean, including frames with an obvious defect sitting in the middle of the
image. Confident silence is the worst failure mode: nothing tells you it's wrong.

## The hunt

The model was a FOMO / MobileNetV2 classifier a teammate had trained and exported
to TFLite; my job was to wire it into the dashboard's inference loop. So I started
instrumenting the boundary between my code and the interpreter. I logged the raw
output tensor — it was moving, but barely, and never crossed the threshold. That
ruled out a dead model and pointed at what I was feeding it. I dumped the exact
array going into `set_tensor` and compared it, field by field, against what the
interpreter actually expected.

## The contract

Everything was wrong in a quiet way. The model wanted grayscale; I was handing it
three colour channels. It wanted a `[1, 96, 96, 1]` tensor; I was resizing to the
wrong dimensions and channel count. It wanted INT8, quantized to the model's own
scale and zero-point; I was passing float32 the interpreter silently
reinterpreted as garbage. And the head was a softmax over a 12×12 spatial grid —
96 pixels at a stride of 8 — which is exactly why the dashboard overlay is a 12×12
grid, not the single label I'd assumed. None of these mismatches raises an error.
TFLite takes whatever shape and dtype you give it and does *something*. Once I
matched all four — grayscale, 96×96, INT8 with the right quantization params, and
the softmax grid head — detections appeared immediately.

## Takeaway

A model's input contract — shape, channels, dtype, quantization — is as
load-bearing as its weights, and almost nobody writes it down. The interpreter
won't defend it for you. Now I treat "the model runs but detects nothing" as an
input-contract bug until proven otherwise, and I verify the tensor going in
before I ever question the network.
