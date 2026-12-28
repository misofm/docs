---
title: Party Link Deezer
description: Add Deezer to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 20 bytes of digits.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.deezer.com/artist/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_deezer::party_link_deezer`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, artist_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xa828aacf0b230ce5b1db5ae4e94ec6676252011296387fdca6865c2f8496f09c/contracts) `0xa828aacf0b230ce5b1db5ae4e94ec6676252011296387fdca6865c2f8496f09c`
- [Testnet](https://suiscan.xyz/testnet/object/0xcffeead8cb80ae074951cc3b8bbb097ff275f765904ebf5face8c162d2d09f54/contracts) `0xcffeead8cb80ae074951cc3b8bbb097ff275f765904ebf5face8c162d2d09f54`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_deezer/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_deezer/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
