---
title: Party Link Merch
description: Link a merchandise store to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Any text with a length of 1–2,048 bytes.
- **Stored bytes.** UTF-8 bytes as given.
- **Client display.** The URL as given.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_merch::party_link_merch`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, url: String)` | `()` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xbbb2102d47f32b151ea3028cf019eb3bba3bf4189fbca3c57394a4488e40e8b7/contracts) `0xbbb2102d47f32b151ea3028cf019eb3bba3bf4189fbca3c57394a4488e40e8b7`
- [Testnet](https://suiscan.xyz/testnet/object/0x595924b7850f435b44c78e5013f8a41d14c2f7804e5c2aed2fa3303a5a1d7f35/contracts) `0x595924b7850f435b44c78e5013f8a41d14c2f7804e5c2aed2fa3303a5a1d7f35`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_merch/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_merch/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
