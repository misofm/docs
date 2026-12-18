---
title: Party Link YouTube Music
description: Add YouTube Music to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Exactly 24 bytes of letters and digits, plus `-_`; starts with `UC`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://music.youtube.com/channel/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_youtube_music::party_link_youtube_music`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, channel_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter · `2` EMissingPrefix

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x7f7fedb528f2bf466f89f82944a54e835b4194b269f9738c8622d227ee8ef66c/contracts) `0x7f7fedb528f2bf466f89f82944a54e835b4194b269f9738c8622d227ee8ef66c`
- [Testnet](https://suiscan.xyz/testnet/object/0xdeba38967d9cd86e884c82f3543e53d861b3f0d920907ed3461f4028f5708712/contracts) `0xdeba38967d9cd86e884c82f3543e53d861b3f0d920907ed3461f4028f5708712`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_youtube_music/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_youtube_music/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
