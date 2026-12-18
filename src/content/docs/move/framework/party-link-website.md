---
title: Party Link Website
description: Link a website to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Any text with a length of 1–2,048 bytes.
- **Stored bytes.** UTF-8 bytes as given.
- **Client display.** The URL as given.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_website::party_link_website`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, url: String)` | `()` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x3f0380649d6c43e1527804bda31835d160ac9fc0ec3890b4f44f10a4367a9ad2/contracts) `0x3f0380649d6c43e1527804bda31835d160ac9fc0ec3890b4f44f10a4367a9ad2`
- [Testnet](https://suiscan.xyz/testnet/object/0x680285d138971aca338c9630662f1e5f43bbe3f08610142bfc46af1e092b967c/contracts) `0x680285d138971aca338c9630662f1e5f43bbe3f08610142bfc46af1e092b967c`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_website/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_website/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
