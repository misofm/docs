---
title: Party Link Spotify
description: Add Spotify to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** Exactly 22 bytes of letters and digits.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://open.spotify.com/artist/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_spotify::party_link_spotify`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, artist_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xf3086139395653b2c0e0f71511a18998cc8e00825e23f325deea3f293b95ace1/contracts) `0xf3086139395653b2c0e0f71511a18998cc8e00825e23f325deea3f293b95ace1`
- [Testnet](https://suiscan.xyz/testnet/object/0x2a8ee9b0470ea40b12f788c4a83f6252f1ae59cce15f760c4ef6bb8c44728461/contracts) `0x2a8ee9b0470ea40b12f788c4a83f6252f1ae59cce15f760c4ef6bb8c44728461`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_spotify/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_spotify/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
