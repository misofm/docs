---
title: Prepare a Party draft
description: Let a user review names and track each approved creation without submitting twice.
---

Use a draft when you want to create a Party for a new artist or label. The assistant proposes names. The user decides what to publish in Miso Admin.

## 1. Check for an existing Party

Request all three [scopes](/mcp/authentication/#3-choose-permissions). Page through [list_my_parties](/mcp/tools/#list_my_parties) and confirm any likely match with the user. If the Party exists, open its `admin_url`.

## 2. Prepare the names

Use the [Bash helper](/mcp/quickstart/) with an access token for this network. Generate and save a unique key for each intended batch before sending the request.

```bash
miso_rpc tools/call prepare_party_creation \
  '{"names":["North Pier"],"request_key":"catalog-42-north-pier"}'
```

### Read the result

Here’s an example of the tool payload on testnet.

```json
{
  "request_id": "8fe91fc0-59a3-4cd8-87b0-66c08b6926f1",
  "network": "testnet",
  "expires_at": "2026-12-18T15:15:00.000Z",
  "review_url": "https://admin.testnet.miso.fm/mcp/review/8fe91fc0-59a3-4cd8-87b0-66c08b6926f1",
  "execution_enabled": true,
  "sponsorship": "recheck_at_approval",
  "items": [
    {"name":"North Pier","matches":[],"status":"awaiting_approval"}
  ]
}
```

## 3. Hand off for review

Send the user the returned `review_url` and show each proposed name and its `matches`. Verify the Admin host matches `network`. The user signs in with the same wallet, checks spelling and existing Parties, then approves each item individually. Sponsorship is checked again at approval.

On **mainnet**, `execution_enabled` is `false`. You can review a draft there. To publish through the MCP review flow, use testnet. A testnet creation stays on testnet.

## 4. Check each item

Use the actual request ID from step 2. Run this after the user returns from Admin.

```bash
miso_rpc tools/call get_party_request \
  '{"request_id":"8fe91fc0-59a3-4cd8-87b0-66c08b6926f1"}'
```

| Item status | Next step |
| --- | --- |
| `awaiting_approval` | Wait for review or cancellation. Check `execution_enabled` before offering approval. |
| `pending_verification` | A claim has started. Refresh status. Never automatically submit a second request. |
| `created` | Show `party_id`, `admin_url` and the transaction `digest`. |
| `cancelled` | Stop. Cancellation affects the items still awaiting approval. |
| `expired` | Check existing Parties before preparing a new draft. |

A pending item might have no digest if signing stopped after the claim. Check the wallet’s transaction history and the Parties list. When a digest exists, Miso checks the checkpointed transaction, creation event, derived admin capability, wallet ownership and exact name before reporting success. A later rename or transfer can prevent that check from succeeding.

## Retry safely

- **Lost response.** Retry with the same connection, key and ordered names. The original draft is returned while retained, including after expiry. Changing the names or their order under that key fails.
- **No key.** An identical ordered list can reuse an unexpired draft on this connection. Use an explicit key for predictable retries.
- **Time limits.** Unapproved items expire after 15 minutes. Miso retains drafts for up to seven days after expiry. Disconnecting deletes that connection’s drafts.
- **Wallet limits.** Up to 10 unexpired drafts and 100 retained drafts across apps. Cancelled and completed batches can still occupy capacity. Wait for expiry or retention cleanup before retrying.
