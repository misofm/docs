---
title: Party Link Amazon Music
description: Add Amazon Music to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Exactly 10 bytes of uppercase letters and digits.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://music.amazon.com/artists/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_amazon_music::party_link_amazon_music`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, artist_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x713b2afe63a45d2bf36503ed3d09520956437836cdbcdc63331799a44bb3bcc3/contracts) `0x713b2afe63a45d2bf36503ed3d09520956437836cdbcdc63331799a44bb3bcc3`
- [Testnet](https://suiscan.xyz/testnet/object/0x9d5ff50f66a6dfb26f81876a5cbd5288d307b117a6978da00128c0316ff1fd50/contracts) `0x9d5ff50f66a6dfb26f81876a5cbd5288d307b117a6978da00128c0316ff1fd50`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_amazon_music/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_amazon_music/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
