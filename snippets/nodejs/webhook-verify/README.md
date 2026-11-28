# Webhook HMAC Signature Verification

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-006` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Node.js 18+ (ESM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Constant-time HMAC-SHA256 verification with timestamp tolerance to reduce replay attacks. Works with the raw request body.

## File list
- `webhook-verify.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import express from 'express';
import { verifyWebhook } from './webhook-verify.js';
app.post('/hook', express.raw({ type: '*/*' }), (req, res) => {
  const ok = verifyWebhook({ secret: process.env.WEBHOOK_SECRET, rawBody: req.body, signature: req.get('x-signature'), timestamp: req.get('x-timestamp') });
  if (!ok) return res.sendStatus(401);
  res.sendStatus(200);
});
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Signing format here is generic (`timestamp.body`). Adapt for provider-specific schemes.

## Security considerations
You must verify against the RAW bytes. Parsing JSON first and re-serialising breaks signatures. Match the exact signing scheme of your provider (Stripe, GitHub, Razorpay each differ).

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
