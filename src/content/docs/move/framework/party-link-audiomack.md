---
title: Party Link Audiomack
description: Add Audiomack to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** 1 to 64 bytes of lowercase letters and digits, plus `-_`.
- **Stored bytes.** UTF-8 bytes of the identifier as given.
- **Client display.** `https://audiomack.com/{}`.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_audiomack::party_link_audiomack`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, username: String)` | `()` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidCharacter

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x35bee10dc0adb818cf948897d4e310843101a914aa442b55ee3a3c6ba149f303/contracts) `0x35bee10dc0adb818cf948897d4e310843101a914aa442b55ee3a3c6ba149f303`
- [Testnet](https://suiscan.xyz/testnet/object/0xc14e0bc2f05283c8bb7dd34b59beecd9d68f9007d22252b43c89b24bae608802/contracts) `0xc14e0bc2f05283c8bb7dd34b59beecd9d68f9007d22252b43c89b24bae608802`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_audiomack/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_audiomack/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
