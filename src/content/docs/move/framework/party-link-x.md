---
title: Party Link X
description: Add X to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 15 bytes of letters and digits, plus `_`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://x.com/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_x::party_link_x`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xa4eaa1996b1065f7d17926166c4a6da4e30dfa69ab71430c1b397885ecf0331d/contracts) `0xa4eaa1996b1065f7d17926166c4a6da4e30dfa69ab71430c1b397885ecf0331d`
- [Testnet](https://suiscan.xyz/testnet/object/0xd058b0cb444566d38b43cb673c581b7d993298333313049c9b1dae0e74ecb133/contracts) `0xd058b0cb444566d38b43cb673c581b7d993298333313049c9b1dae0e74ecb133`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_x/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_x/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
