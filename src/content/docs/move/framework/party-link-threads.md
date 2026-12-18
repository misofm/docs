---
title: Party Link Threads
description: Add Threads to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 30 bytes of letters and digits, plus `._`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://www.threads.com/@{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_threads::party_link_threads`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x6a50658c7e260796b8321936e21f8d70da202a19e4e02e551ec6a68d970df30a/contracts) `0x6a50658c7e260796b8321936e21f8d70da202a19e4e02e551ec6a68d970df30a`
- [Testnet](https://suiscan.xyz/testnet/object/0x08e001b147f8824b0c7435392158884c3027c03192a8796164017578ded8ec4d/contracts) `0x08e001b147f8824b0c7435392158884c3027c03192a8796164017578ded8ec4d`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_threads/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_threads/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
