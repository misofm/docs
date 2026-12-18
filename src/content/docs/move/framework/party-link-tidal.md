---
title: Party Link Tidal
description: Add Tidal to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 20 bytes of digits.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://tidal.com/artist/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_tidal::party_link_tidal`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, artist_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xd3f20dc31129bc461bb2ae98a275f0b1ae44d3abfcd44f617e317c6b94490a89/contracts) `0xd3f20dc31129bc461bb2ae98a275f0b1ae44d3abfcd44f617e317c6b94490a89`
- [Testnet](https://suiscan.xyz/testnet/object/0x2b293520c56f7f2614b783bbfe971c7a011c92b4ee67f8f5f68fc81f126c03be/contracts) `0x2b293520c56f7f2614b783bbfe971c7a011c92b4ee67f8f5f68fc81f126c03be`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_tidal/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_tidal/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
