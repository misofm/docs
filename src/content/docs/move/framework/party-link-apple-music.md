---
title: Party Link Apple Music
description: Add Apple Music to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 20 bytes of digits.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://music.apple.com/artist/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_apple_music::party_link_apple_music`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, artist_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x6336979fe86c9c05c03ccd203a114c773392148a27dec3deffbd20b7306ab97f/contracts) `0x6336979fe86c9c05c03ccd203a114c773392148a27dec3deffbd20b7306ab97f`
- [Testnet](https://suiscan.xyz/testnet/object/0x2738c4b1d525053220ba760b540e2d2d7ef48c4b801c7e5df7183188097343bb/contracts) `0x2738c4b1d525053220ba760b540e2d2d7ef48c4b801c7e5df7183188097343bb`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_apple_music/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_apple_music/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
