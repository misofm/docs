---
title: Troubleshoot MCP
description: Identify a failed connection, permission check, or Party request and recover safely.
---

Start with [public discovery](/mcp/quickstart/). If discovery works, call `get_network_config` with `{}` to verify the data service and network. Check authorization and tool errors separately.

## The app won’t connect

| Symptom | What to check |
| --- | --- |
| Client calls `initialize`, expects a session ID, or tries `/oauth/register` | Choose a client that supports sessionless HTTP `2026-07-28` and Client ID Metadata Documents. |
| Consent never opens | Use the network’s exact resource URL, an HTTPS client ID, a registered callback, state and S256 PKCE. Check that the metadata URL returns JSON without authentication. |
| Request unavailable | Restart in the original app. Complete consent in one browser with cookies enabled. Don’t reuse or share the approval link. |
| App missing in Connections | The app must finish the code exchange. Check the network, wallet and callback. An approval alone doesn’t establish access. |
| Browser reports a CORS failure | A browser client needs an allowed origin. For Admin, open the matching `admin.miso.fm` or `admin.testnet.miso.fm` site. |
| An older connection stopped working | Start a fresh OAuth connection. Pilot approvals don’t carry over. |

## An HTTP request failed

| Status | Recovery |
| --- | --- |
| `400` | Check the JSON body, protocol version and routing headers. OAuth clients should check the error code and restart if the grant is invalid. |
| `401` | For public reads, omit `Authorization`. For account tools, read `WWW-Authenticate`. Check the resource and refresh once. If refresh fails, reconnect. |
| `403` | Check origin, network and whether execution is enabled. |
| `404` or `405` | POST to the exact MCP endpoint. Use GET for OAuth discovery and browser authorization. |
| `413` | Reduce the request below the 64 KiB limit. |
| `429` or `503` | Back off with jitter. Honor `Retry-After` if supplied. Reuse the draft key when retrying. |

## A tool failed with HTTP 200

Read `error` on the JSON-RPC response and `isError` on the tool result. The first indicates a protocol error. The second can indicate an invalid input or an application decision.

- **Object unavailable.** Check the network, object type and full ID. For example, `get_recording` takes `recordingId`, while `get_composition` takes `compositionId`.
- **Missing permissions.** Compare granted [scopes](/mcp/authentication/#3-choose-permissions) with the [tool table](/mcp/tools/). Ask for a new connection only if the user wants the extra access.
- **Party unavailable.** Check the full Party ID against a fresh list on this wallet.
- **Draft unavailable.** Use the original connection and request UUID. A different app or a new grant can’t retrieve it.
- **Pending creation.** [Check the receipt](/mcp/drafts/#4-check-each-item) before proposing another creation.

For support, record the network, client version, method, tool name, time in UTC and HTTP status. Remove access tokens, authorization codes, full callback URLs, cookies and personal details.
