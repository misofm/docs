---
title: Party Link Instagram
description: Add Instagram to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 30 bytes of letters and digits, plus `._`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.instagram.com/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_instagram::party_link_instagram`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter · `2` EOnlyDots

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x43b9be6c9dcefe6c41c7829710f7949e11cf9a3b79e7363997c9c68b232f3a18/contracts) `0x43b9be6c9dcefe6c41c7829710f7949e11cf9a3b79e7363997c9c68b232f3a18`
- [Testnet](https://suiscan.xyz/testnet/object/0x1ecfd3b835571d42272153f0f467ab20abe70d670b11524917988c46193b9fd3/contracts) `0x1ecfd3b835571d42272153f0f467ab20abe70d670b11524917988c46193b9fd3`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_instagram/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_instagram/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
