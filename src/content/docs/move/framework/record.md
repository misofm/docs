---
title: Record
description: Create an edition and issue numbered copies of a licensed release.
---

A `Pressing` is an edition. A `Record` is one transferable copy. For a run of 100 copies, set `max_supply` to 100. If you deliver 25 complimentary copies, at most 75 remain for sale.

## Create an edition

The `ReleaseAdminCap` holder calls `pressing::new`. Editions are consecutive `u16` values beginning at 1. The previous edition must exist. Pick a positive `u32` lifetime limit. Neither the edition number nor the limit can change.

Keep the separate `PressingAdminCap`, then share the Pressing. Derive the pressing address from the release and edition. Derive a copy’s address from the pressing and its number.

## Choose an issuance method

- [Record Sale](/move/framework/record-sale/) takes the exact price and forwards payment through the license.
- [Record Delivery](/move/framework/record-delivery/) sends a complimentary copy directly to an address.
- For a custom method, define a droppable witness whose construction your module controls. The pressing admin authorizes its type with `authorize_issuance`. Review all paths that can construct it. The method decides payment and recipient policy.

`record::new` checks the matching [fully authorized license](/move/framework/release-license/), the witness type and remaining capacity. Copy numbers start at 1. The issuance counter is shared across methods. Revoking a method stops its future issuance without invalidating existing copies.

## Handle a copy

Transfer the returned Record or store it in a [Player](/move/framework/player-storage/). Anyone with the Record by value can destroy it. Destruction never resets supply or frees its number. Refresh [Record Access](/move/framework/record-access/) when ownership changes.

## Authorize an issuance method

```move
public fun authorize_issuance<IssuanceMethod: drop>(
    self: &mut Pressing,
    cap: &PressingAdminCap,
) {
    self.authorize(cap);
    let issuance_method = type_name::with_defining_ids<IssuanceMethod>();
    assert!(!self.issuance_methods.contains(&issuance_method), EIssuanceAlreadyAuthorized);
    self.issuance_methods.insert(issuance_method);
    emit(PressingIssuanceAuthorizedEvent<IssuanceMethod> { pressing_id: cap.pressing_id });
}
```

## Move reference

### `record::pressing`

| Call | Returns |
| --- | --- |
| `share(self: Pressing)` | `()` |
| `release_id(self: &Pressing)` | `ID` |
| `edition(self: &Pressing)` | `u16` |
| `supply(self: &Pressing)` | `u32` |
| `max_supply(self: &Pressing)` | `u32` |
| `issuance_methods(self: &Pressing)` | `&VecSet<TypeName>` |
| `is_issuance_authorized<IssuanceMethod: drop>(self: &Pressing)` | `bool` |
| `derive_address(release: &Release, edition: u16)` | `address` |
| `uid(self: &Pressing)` | `&UID` |
| `pressing_admin_cap_pressing_id(cap: &PressingAdminCap)` | `ID` |
| `derive_admin_cap_address(self: &Pressing)` | `address` |
| `new(release: &mut Release, release_cap: &ReleaseAdminCap, edition: u16, max_supply: u32): (Pressing, PressingAdminCap)` | `()` |
| `authorize_issuance<IssuanceMethod: drop>(self: &mut Pressing, cap: &PressingAdminCap)` | `()` |
| `revoke_issuance<IssuanceMethod: drop>(self: &mut Pressing, cap: &PressingAdminCap)` | `()` |
| `uid_mut(self: &mut Pressing, cap: &PressingAdminCap)` | `&mut UID` |

| Event | Fields |
| --- | --- |
| `PressingCreatedEvent` | `pressing_id: ID, pressing_admin_cap_id: ID, release_id: ID, edition: u16, max_supply: u32` |
| `PressingIssuanceAuthorizedEvent<phantom IssuanceMethod>` | `pressing_id: ID` |
| `PressingIssuanceRevokedEvent<phantom IssuanceMethod>` | `pressing_id: ID` |

**Abort codes**

`0` EUnauthorized · `1` EZeroEdition · `2` EZeroMaxSupply · `3` EIssuanceNotAuthorized · `4` EMaxSupplyReached · `5` EPreviousEditionNotFound · `6` EIssuanceAlreadyAuthorized

### `record::record`

| Call | Returns |
| --- | --- |
| `new<IssuanceMethod: drop>(pressing: &mut Pressing, license: &ReleaseLicense, _: IssuanceMethod)` | `Record` |
| `destroy(self: Record)` | `()` |
| `uid_mut(self: &mut Record)` | `&mut UID` |
| `release_id(self: &Record)` | `ID` |
| `pressing_id(self: &Record)` | `ID` |
| `edition(self: &Record)` | `u16` |
| `number(self: &Record)` | `u32` |
| `derive_address(pressing: &Pressing, number: u32)` | `address` |
| `uid(self: &Record)` | `&UID` |

| Event | Fields |
| --- | --- |
| `RecordCreatedEvent<phantom IssuanceMethod>` | `record_id: ID, pressing_id: ID, release_id: ID, edition: u16, number: u32` |
| `RecordDestroyedEvent` | `record_id: ID` |

**Abort codes**

`0` EWrongReleaseLicense · `1` ELicenseNotAuthorized

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x4b96fe3442f2f6c4ddde773cbc4768e045e36ec40b024d82cd19b06e083ac188/contracts) `0x4b96fe3442f2f6c4ddde773cbc4768e045e36ec40b024d82cd19b06e083ac188`
- [Testnet](https://suiscan.xyz/testnet/object/0x21fb0203cec7761efaa0990d0b09a17ec7fcbee60c666eeeebf20930d5a7ae70/contracts) `0x21fb0203cec7761efaa0990d0b09a17ec7fcbee60c666eeeebf20930d5a7ae70`

[Check network compatibility](/move/framework/#compatibility-and-deployments)

The source revision below is local. Use the network links above to inspect the published modules.

Contract excerpts and API definitions from `misofm/framework` at `68c23bbba380b372d2a7088d5ef59fe90fd472f2`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
