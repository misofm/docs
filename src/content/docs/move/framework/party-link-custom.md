---
title: Party Link Custom
description: Add up to 20 labeled links to a Party profile.
---

Call `add` on a new [Party Link list](/move/framework/party-link/) before saving the complete list with `set_links` and the matching `PartyAdminCap`. Include this platform only once.

- **Input.** `labels` and `urls`, equal length, 1 to 20 pairs. Each label 1 to 40 bytes. Each URL any non-empty text, unchecked here.
- **Stored bytes.** BCS of `vector<CustomLink { label: String, url: String }>`: a ULEB128 count, then each label and URL as ULEB128-length-prefixed UTF-8. The core's 2048-byte limit applies to the whole encoding.
- **Client display.** Each URL is used as given.

A valid payload can still point to an unrelated account or unsafe destination. Check the scheme and host before opening external links.

## Move reference

### `party_link_custom::party_link_custom`

| Call | Returns |
| --- | --- |
| `add(links: &mut PartyLinks, labels: vector<String>, mut urls: vector<String>)` | `()` |

**Abort codes**

`0` EInvalidCount · `1` ELengthMismatch · `2` EInvalidLabel · `3` EEmptyUrl

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x33742cb59317bdedc0f2b0a81695e1cd670386430175744cfc2a86ddefc2d94e/contracts) `0x33742cb59317bdedc0f2b0a81695e1cd670386430175744cfc2a86ddefc2d94e`
- [Testnet](https://suiscan.xyz/testnet/object/0x83a698168fdf31a2a43412e8d7ad02d9135f670d135dff66154df5631a6a5261/contracts) `0x83a698168fdf31a2a43412e8d7ad02d9135f670d135dff66154df5631a6a5261`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_custom/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/platforms/party_link_custom/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
