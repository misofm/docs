---
title: Release License
description: Collect every recording admin’s consent and route revenue by track.
---

One license belongs to one [Release](/move/music-protocol/release/). It records the split vector that recording admins approve. The [Pressing](/move/framework/record/) separately controls which methods can issue copies.

## Collect approvals

1. The release admin calls `new` with one BPS value per track, in playback order. The values must total 10,000. Keep the returned license in the transaction for immediate approvals, or call `share` for other admins to use.
2. Each recording admin calls `authorize` with their recording, matching cap, release and the **whole** expected split vector. A stale vector fails with `ESplitsChanged`.
3. While the license is incomplete, a recording admin can `revoke` their approval. The release admin can change splits only when the count is zero.
4. The last approval makes the license permanent. Verify `is_authorized` before issuing a Record. A single-track release reaches this state on its first approval.

## Follow a payment

For two tracks split 6,000 and 4,000 BPS, forwarding 101 base units sends 60 and 40 to the recording pool addresses. The last unit stays at the license address. Each amount is rounded down independently. Zero amounts are skipped.

`forward` accepts revenue in any license state. `receive_and_forward` handles supplied coins. `redeem_and_forward` handles the settled address balance, including earlier rounding remainders. It returns zero on a repeated pass in the same millisecond for a currency or if the snapshot can’t pay every positive split at least one unit. [Settle each recording pool](/move/framework/royalty-pool/#settle-and-claim) to credit stakes.

## Decide whom to trust

Recording admins approve the release and splits. A pressing admin can later enable complimentary copies or a custom method that collects payments elsewhere. Only funds sent through this license follow its splits. Review the pressing’s authorized methods before relying on sale revenue.

## Forward received coins

```move
public fun receive_and_forward<Currency>(
    self: &mut ReleaseLicense,
    release: &Release,
    coins: vector<Receiving<Coin<Currency>>>,
): u64 {
    assert!(object::id(release) == self.release_id, EWrongRelease);
    let revenue = hikida::receive_coins_as_balance(&mut self.id, coins);
    let value = revenue.value();
    forward(self, release, revenue);
    value
}
```

## Move reference

### `release_license::release_license`

| Call | Returns |
| --- | --- |
| `share(self: ReleaseLicense)` | `()` |
| `forward<Currency>(self: &ReleaseLicense, release: &Release, mut revenue: Balance<Currency>)` | `()` |
| `redeem_and_forward<Currency>(self: &mut ReleaseLicense, release: &Release, root: &AccumulatorRoot)` | `u64` |
| `receive_and_forward<Currency>(self: &mut ReleaseLicense, release: &Release, coins: vector<Receiving<Coin<Currency>>>)` | `u64` |
| `release_id(self: &ReleaseLicense)` | `ID` |
| `splits(self: &ReleaseLicense)` | `&vector<BPS>` |
| `is_authorized(self: &ReleaseLicense)` | `bool` |
| `authorized_recording_count(self: &ReleaseLicense)` | `u8` |
| `has_license(release: &Release)` | `bool` |
| `derive_address(release: &Release)` | `address` |
| `has_release_authorization(recording: &Recording, release_id: ID)` | `bool` |
| `has_any_release_authorization(recording: &Recording)` | `bool` |
| `release_authorization_count(recording: &Recording)` | `u64` |
| `new(release: &mut Release, cap: &ReleaseAdminCap, splits: vector<BPS>)` | `ReleaseLicense` |
| `set_splits(self: &mut ReleaseLicense, cap: &ReleaseAdminCap, splits: vector<BPS>)` | `()` |
| `authorize(self: &mut ReleaseLicense, recording: &mut Recording, cap: &RecordingAdminCap, release: &Release, splits: vector<BPS>)` | `()` |
| `revoke(self: &mut ReleaseLicense, recording: &mut Recording, cap: &RecordingAdminCap)` | `()` |

| Event | Fields |
| --- | --- |
| `ReleaseLicenseCreatedEvent` | `release_id: ID, license_id: ID, splits_bps: vector<u16>` |
| `ReleaseLicenseSplitsSetEvent` | `release_id: ID, license_id: ID, splits_bps: vector<u16>` |
| `ReleaseAuthorizationGrantedEvent` | `recording_id: ID, release_id: ID, license_id: ID, splits_bps: vector<u16>, authorized_recording_count: u8` |
| `ReleaseLicenseAuthorizedEvent` | `release_id: ID, license_id: ID` |
| `ReleaseAuthorizationRevokedEvent` | `recording_id: ID, release_id: ID, license_id: ID, authorized_recording_count: u8` |
| `ReleaseRevenueForwardedEvent<phantom Currency>` | `release_id: ID, license_id: ID, values: vector<u64>, remainder: u64` |

**Abort codes**

`0` EWrongSplitCount · `1` ESplitNotFull · `2` EWrongRelease · `3` ERecordingNotFound · `4` EAuthorizationNotFound · `5` ELicenseAlreadyAuthorized · `6` ESplitsLocked · `7` EUnauthorized · `8` ERecordingAlreadyAuthorized · `9` ESplitsChanged

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x3bcd064395b62c813290bca771571191b97622abc218f9f1ea0bf5bf9369fc03/contracts) `0x3bcd064395b62c813290bca771571191b97622abc218f9f1ea0bf5bf9369fc03`
- [Testnet](https://suiscan.xyz/testnet/object/0x4703fbe455f7b8f834070e4a7795fd122b02190dfb97add232d331ce00b6bb81/contracts) `0x4703fbe455f7b8f834070e4a7795fd122b02190dfb97add232d331ce00b6bb81`

[Check network compatibility](/move/framework/#compatibility-and-deployments)

The source revision below is local. Use the network links above to inspect the published modules.

Contract excerpts and API definitions from `misofm/framework` at `68c23bbba380b372d2a7088d5ef59fe90fd472f2`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
