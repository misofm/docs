---
title: Party Avatar
description: Set a square profile image for a Party.
---

Upload the image to Walrus and call `set_avatar` with the Party, its `PartyAdminCap`, and the blob ID as a `u256`. Check `has_avatar` before reading `avatar`. Show initials if the image is missing or unavailable.

Use `clear_avatar` to remove the reference. Check content type and dimensions in your client. Use [Party Hero](/move/framework/party-hero/) for a wide banner.

## Read an existing avatar

```move
public fun avatar(party: &Party): u256 {
    assert!(has_avatar(party), ENoAvatar);
    *df::borrow(party.uid(), PartyAvatarKey())
}
```

## Move reference

### `party_avatar::party_avatar`

| Call | Returns |
| --- | --- |
| `has_avatar(party: &Party)` | `bool` |
| `avatar(party: &Party)` | `u256` |
| `set_avatar(party: &mut Party, cap: &PartyAdminCap, blob_id: u256)` | `()` |
| `clear_avatar(party: &mut Party, cap: &PartyAdminCap)` | `()` |

| Event | Fields |
| --- | --- |
| `PartyAvatarSetEvent` | `party_id: ID, blob_id: u256` |
| `PartyAvatarClearedEvent` | `party_id: ID` |

**Abort codes**

`0` ENoAvatar

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xcf0774482f5fc5bb958003c8fb312b6d475fb68dcc95b1051b1d32cefc9b76c6/contracts) `0xcf0774482f5fc5bb958003c8fb312b6d475fb68dcc95b1051b1d32cefc9b76c6`
- [Testnet](https://suiscan.xyz/testnet/object/0x42c7f7c2e927e473d684a587b126d8dd6da0cd692875a175db910398e063cbd7/contracts) `0x42c7f7c2e927e473d684a587b126d8dd6da0cd692875a175db910398e063cbd7`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_avatar/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_avatar/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
