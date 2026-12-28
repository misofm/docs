---
title: Party Link Bandcamp
description: Add Bandcamp to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 63 bytes of lowercase letters and digits, plus `-`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://{}.bandcamp.com`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_bandcamp::party_link_bandcamp`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, subdomain: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xd7edfa4f3b18e655001fec251418f14210105ca24bf22831eaa2a3fe2bb32e72/contracts) `0xd7edfa4f3b18e655001fec251418f14210105ca24bf22831eaa2a3fe2bb32e72`
- [Testnet](https://suiscan.xyz/testnet/object/0x685232f6907515494c2294f8035efd5bf4210288eef3c42f882dc2103930cd46/contracts) `0x685232f6907515494c2294f8035efd5bf4210288eef3c42f882dc2103930cd46`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_bandcamp/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_bandcamp/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
