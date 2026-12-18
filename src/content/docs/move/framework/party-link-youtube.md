---
title: Party Link YouTube
description: Add YouTube to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Exactly 24 bytes of letters and digits, plus `-_`; starts with `UC`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.youtube.com/channel/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_youtube::party_link_youtube`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, channel_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter · `2` EMissingPrefix

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xc59089953225087c6f5205a77619035187174b5806df6fe885ab840b6cffff74/contracts) `0xc59089953225087c6f5205a77619035187174b5806df6fe885ab840b6cffff74`
- [Testnet](https://suiscan.xyz/testnet/object/0xf01119da6e51f9491b95014644a4d55ad5355722c9046b4a38a6338b5d25b580/contracts) `0xf01119da6e51f9491b95014644a4d55ad5355722c9046b4a38a6338b5d25b580`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_youtube/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_youtube/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
