---
title: Party Link Bluesky
description: Add Bluesky to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 3 to 253 bytes of letters and digits, plus `.-`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://bsky.app/profile/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_bluesky::party_link_bluesky`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, handle: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x7b3c1676c8f6bb7d74e4b13e06a464b3be32bb43c9d0ac03d277f2feb3b1e2a0/contracts) `0x7b3c1676c8f6bb7d74e4b13e06a464b3be32bb43c9d0ac03d277f2feb3b1e2a0`
- [Testnet](https://suiscan.xyz/testnet/object/0x9a32ea53af9aa71ca8d660e3fa2f344b12c939f6c70fee82d65cf7a4639eec5f/contracts) `0x9a32ea53af9aa71ca8d660e3fa2f344b12c939f6c70fee82d65cf7a4639eec5f`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_bluesky/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_bluesky/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
