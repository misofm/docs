---
title: Party Link Discord
description: Add Discord to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 2 to 32 bytes of letters and digits, plus `-`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://discord.gg/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_discord::party_link_discord`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, invite_code: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x6ed061c2e9b86a2e9b10cc209a42c8e5ecd0aabc72d4a3b09039c0cf2e7d7b00/contracts) `0x6ed061c2e9b86a2e9b10cc209a42c8e5ecd0aabc72d4a3b09039c0cf2e7d7b00`
- [Testnet](https://suiscan.xyz/testnet/object/0x7a0a0f9ddbda50a21b18be9c8b4f9c6e3668eb4ce6d3acd6d013c5831365669d/contracts) `0x7a0a0f9ddbda50a21b18be9c8b4f9c6e3668eb4ce6d3acd6d013c5831365669d`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_discord/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_discord/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
