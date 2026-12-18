---
title: Party Hero
description: Choose a banner image for a Party profile.
---

Upload the banner to Walrus. Pass its `u256` blob ID to `set_hero` with the mutable Party and matching `PartyAdminCap`. Check `has_hero` before reading `hero`. Allow a missing or unavailable image in your layout.

Use `clear_hero` to remove the reference. [Party Avatar](/move/framework/party-avatar/) stores the separate profile image.

## Read an existing banner

```move
public fun hero(party: &Party): u256 {
    assert!(has_hero(party), ENoHero);
    *df::borrow(party.uid(), PartyHeroKey())
}
```

## Move reference

### `party_hero::party_hero`

| Call | Returns |
| --- | --- |
| `has_hero(party: &Party)` | `bool` |
| `hero(party: &Party)` | `u256` |
| `set_hero(party: &mut Party, cap: &PartyAdminCap, blob_id: u256)` | `()` |
| `clear_hero(party: &mut Party, cap: &PartyAdminCap)` | `()` |

| Event | Fields |
| --- | --- |
| `PartyHeroSetEvent` | `party_id: ID, blob_id: u256` |
| `PartyHeroClearedEvent` | `party_id: ID` |

**Abort codes**

`0` ENoHero

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x0190abfd30601dc9a8b4f3b6ce2608ac80458cc12979e3265abfa0087394b376/contracts) `0x0190abfd30601dc9a8b4f3b6ce2608ac80458cc12979e3265abfa0087394b376`
- [Testnet](https://suiscan.xyz/testnet/object/0x10f75f32a409fd77beec1ca0ccd0cf535dcd56a32c63fac802aadd63e8640176/contracts) `0x10f75f32a409fd77beec1ca0ccd0cf535dcd56a32c63fac802aadd63e8640176`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_hero/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_hero/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
