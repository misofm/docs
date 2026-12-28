---
title: Party Link Email
description: Add a contact email to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Any text with a length of 1–2,048 bytes.
- **Stored bytes.** UTF-8 bytes as given.
- **Client display.** `mailto:{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_email::party_link_email`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, address: String)` | `()` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xf499c965cd54a41405c29eebe19e12e59cd29dff7fb9750366a77e2f8f606b54/contracts) `0xf499c965cd54a41405c29eebe19e12e59cd29dff7fb9750366a77e2f8f606b54`
- [Testnet](https://suiscan.xyz/testnet/object/0x83478c40f593d311026fbc15e2e4c519da173d701d9559d7737b00f46232a81f/contracts) `0x83478c40f593d311026fbc15e2e4c519da173d701d9559d7737b00f46232a81f`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_email/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_email/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
