---
title: Party Link Facebook
description: Add Facebook to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 50 bytes of letters and digits, plus `.`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.facebook.com/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_facebook::party_link_facebook`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter · `2` EOnlyDots

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x74ff3a34f97c6bc0b898218a75c7a8f48999071c9e77ec4f25df7dada5610cae/contracts) `0x74ff3a34f97c6bc0b898218a75c7a8f48999071c9e77ec4f25df7dada5610cae`
- [Testnet](https://suiscan.xyz/testnet/object/0x024a0f2172bb7d81ac6f679a544d81be9aeaeeae066801abc8ea0de6aa946932/contracts) `0x024a0f2172bb7d81ac6f679a544d81be9aeaeeae066801abc8ea0de6aa946932`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_facebook/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_facebook/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
