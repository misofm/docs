---
title: Party Link Twitch
description: Add Twitch to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 25 bytes of letters and digits, plus `_`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.twitch.tv/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_twitch::party_link_twitch`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x88c0a7e32d9aff59da081baf115d69f6d6b3a4895e327ea4553991ff157b0d7d/contracts) `0x88c0a7e32d9aff59da081baf115d69f6d6b3a4895e327ea4553991ff157b0d7d`
- [Testnet](https://suiscan.xyz/testnet/object/0xf8c9bccb3dcf87e11958a1da31b021663e8e398879eeaccdb02eec525a0e4d3a/contracts) `0xf8c9bccb3dcf87e11958a1da31b021663e8e398879eeaccdb02eec525a0e4d3a`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_twitch/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_twitch/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
