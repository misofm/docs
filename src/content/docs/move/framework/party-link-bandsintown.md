---
title: Party Link Bandsintown
description: Add Bandsintown to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 20 bytes of digits.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.bandsintown.com/a/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_bandsintown::party_link_bandsintown`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, artist_id: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x5bd7719c45200299c2e501e97a1ef7608ef6e73a29bc42b70615b3dd617987e0/contracts) `0x5bd7719c45200299c2e501e97a1ef7608ef6e73a29bc42b70615b3dd617987e0`
- [Testnet](https://suiscan.xyz/testnet/object/0x3133d6788a2149c106d0fa062a488a1b76c854db3950c2ec9931f6e20d99799c/contracts) `0x3133d6788a2149c106d0fa062a488a1b76c854db3950c2ec9931f6e20d99799c`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_bandsintown/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_bandsintown/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
