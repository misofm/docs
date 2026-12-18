---
title: Party Link TikTok
description: Add TikTok to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 24 bytes of letters and digits, plus `._`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.tiktok.com/@{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_tiktok::party_link_tiktok`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xadb1ea43d3f649892cb8396da2f9a1398f2cdaefccb5165d13d011c18095c04a/contracts) `0xadb1ea43d3f649892cb8396da2f9a1398f2cdaefccb5165d13d011c18095c04a`
- [Testnet](https://suiscan.xyz/testnet/object/0xde89410ead76bfa9b0f53af2509e501634dce76f4ef9a88c3bec7e1b5f8b3029/contracts) `0xde89410ead76bfa9b0f53af2509e501634dce76f4ef9a88c3bec7e1b5f8b3029`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_tiktok/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_tiktok/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
