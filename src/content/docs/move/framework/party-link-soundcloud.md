---
title: Party Link SoundCloud
description: Add SoundCloud to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 64 bytes of lowercase letters and digits, plus `-_`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://soundcloud.com/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_soundcloud::party_link_soundcloud`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x46589f47f2e452622054a6e3b9c53c1455cb5dadf1bdf507df883ca1202e0f7f/contracts) `0x46589f47f2e452622054a6e3b9c53c1455cb5dadf1bdf507df883ca1202e0f7f`
- [Testnet](https://suiscan.xyz/testnet/object/0x6b2761c0fea6919c20eda6fe619ef4c6355eb8f561f0627390d2c550abe56146/contracts) `0x6b2761c0fea6919c20eda6fe619ef4c6355eb8f561f0627390d2c550abe56146`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_soundcloud/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_soundcloud/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
