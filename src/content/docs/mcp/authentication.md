---
title: Authenticate an MCP client
description: Use OAuth with PKCE to connect an app to one Miso wallet on one network.
---

Skip OAuth for [public catalog tools](/mcp/catalog/). Use it for managed Parties and drafts.

Each connection belongs to one app, wallet, and network. Use the authorization code flow with an S256 proof key (PKCE). Your app receives an access token. The user keeps control of signing in Miso Admin.

## 1. Discover the endpoints

Start from the protected resource. An unauthenticated `tools/call` for an account tool also returns its metadata URL in the `WWW-Authenticate` header.

```bash
API=https://api.testnet.miso.fm
RESOURCE="$API/v1/mcp"
curl -fsS "$API/.well-known/oauth-protected-resource/v1/mcp" | jq
curl -fsS "$API/.well-known/oauth-authorization-server" | jq
```

Verify `resource` matches the exact server URL and the issuer matches the expected network. Use the returned `authorization_endpoint` and `token_endpoint`. For mainnet, set `API=https://api.miso.fm` and recompute `RESOURCE`. Keep each network’s tokens separate.

## 2. Publish client metadata

Host a [Client ID Metadata Document](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) as public JSON over HTTPS. Replace both example URLs with your own. The document’s URL is your `client_id`. Miso doesn’t offer dynamic client registration.

```json
{
  "client_id": "https://studio.example.org/mcp-client.json",
  "client_name": "Playlist Studio",
  "redirect_uris": ["https://studio.example.org/oauth/callback"],
  "grant_types": ["authorization_code", "refresh_token"],
  "response_types": ["code"],
  "token_endpoint_auth_method": "none"
}
```

Register the complete callback URI. Use HTTPS. Local clients may use HTTP on `127.0.0.1`, `[::1]`, or `localhost`. Omit URL credentials and fragments. Admin shows both the client domain and the return host.

## 3. Choose permissions

| Scope | Enables |
| --- | --- |
| `parties:read` | List managed Parties and view a Party. Required for draft name matching. |
| `party-drafts:write` | Prepare drafts when combined with `parties:read`. |
| `party-drafts:read` | Check requests made through this connection. |

Send an explicit space-separated `scope`. Omitting it asks for all three. Listing the user’s managed Parties needs just `parties:read`. A draft workflow that checks for completion needs all three. No scope grants signing authority.

## 4. Open consent in the browser

This example runs on a Node.js 24 backend. Generate fresh values for each attempt. Save the verifier and state in a short-lived server session bound to the browser, along with the issuer, resource and callback. Send the browser to `url`.

```js
import { createHash, randomBytes } from "node:crypto";

const api = "https://api.testnet.miso.fm";
const resource = api + "/v1/mcp";
const clientId = "https://studio.example.org/mcp-client.json";
const redirectUri = "https://studio.example.org/oauth/callback";
const state = randomBytes(32).toString("base64url");
const verifier = randomBytes(32).toString("base64url");
const challenge = createHash("sha256").update(verifier).digest("base64url");

const url = new URL(resource + "/oauth/authorize");
url.search = new URLSearchParams({
  response_type: "code",
  client_id: clientId,
  redirect_uri: redirectUri,
  resource,
  scope: "parties:read",
  state,
  code_challenge: challenge,
  code_challenge_method: "S256"
}).toString();
```

Use the same browser throughout. The consent handle is bound to a cookie. If the user declines, stop. If the browser returns with an error, show the decision and discard the pending session.

## 5. Exchange the code

At the callback, load the saved session. Compare the returned `state` with the saved value, check the issuer if supplied, and consume the session once. Reject a missing, expired or mismatched session. Exchange the code immediately. An unexchanged approval expires after 10 minutes.

```js
async function tokenRequest(fields) {
  const response = await fetch(resource + "/oauth/token", {
    method: "POST",
    redirect: "error",
    body: new URLSearchParams({ client_id: clientId, resource, ...fields })
  });
  if (!response.ok) throw new Error("Miso token request failed");
  return response.json();
}

// Use the code from the validated callback and the saved verifier.
const tokens = await tokenRequest({
  grant_type: "authorization_code",
  code,
  redirect_uri: redirectUri,
  code_verifier: verifier
});
```

The connection becomes active at exchange. Send `Authorization: Bearer <access_token>` only on account calls to that resource. Keep tokens, callbacks, cookies and verifiers out of prompts, URLs you share, and logs. Never ask the user for a wallet key or a signer approval code.

## 6. Refresh and disconnect

Access tokens last 15 minutes. Serialize refreshes per connection. Save the returned tokens together, including a replacement refresh token when supplied.

```js
const next = await tokenRequest({
  grant_type: "refresh_token",
  refresh_token: tokens.refresh_token
});
```

A connection lasts at most 30 days. On `invalid_grant`, clear the stored credentials and offer a fresh connection. When the user [disconnects in Admin](/mcp/#manage-access), tool calls and refreshes lose access. Reconnecting creates a separate grant. Old draft IDs won’t follow it.
