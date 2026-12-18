---
title: Release Credits
description: List primary and featured artists on a release.
---

`release_credits` stores one billing credit per [Party](/move/party-protocol/) on a [Release](/move/music-protocol/release/). Use it to set or show primary and featured artists.

## Top-Line Billing

The admin of *The Bodyguard* soundtrack bills Whitney Houston's Party as primary artist. The release stores a credit keyed by her Party ID:

```move
public struct ReleaseCredits has store {
    credits: VecMap<ID, Credit<ReleasePartyRole>>,
}

public struct ReleaseCreditsKey() has copy, drop, store;
```

One dynamic field on the release, under `ReleaseCreditsKey()`, maps each credited Party ID to its credit in insertion order: at most one credit per Party, at most 50 per release. The first `add_credit` attaches the record. The `remove_credit` that empties it detaches it. `has_credits(release)` is true exactly when a credit exists.

A credit is a [`credit`](/move/framework/credit/) `Credit<Role>`: a display name of 1 to 200 bytes and a list of distinct roles. Here the role type is the package's own enum, and a release credit carries exactly one role:

```move
public enum ReleasePartyRole has copy, drop, store {
    Primary,
    Featured,
}
```

The display name is this release's billing name. It is stored with the credit and can differ from the Party's [`party_name`](/move/framework/party-name/), so the billed name survives a Party rename.

Billing is a display claim. No economics read it. It is separate from the performers and producers [`recording_credits`](/move/framework/recording-credits/) records on each recording.

## Adding a Credit

The `ReleaseAdminCap` holder builds and adds the credit in one programmable transaction:

1. Call `release_party_role::new_primary_role()` or `new_featured_role()`.
2. Call `credit::new(display_name, vector[role])`.
3. Call `release_credits::add_credit(release, cap, party, credit)` with the shared Party.

```move
public fun add_credit(
    release: &mut Release,
    cap: &ReleaseAdminCap,
    party: &Party,
    credit: Credit<ReleasePartyRole>,
) {
    assert!(credit.roles().length() == CREDIT_ROLE_COUNT, EInvalidCreditRoleCount);
    let release_id = object::id(release);
    let party_id = object::id(party);
    let display_name = *credit.display_name();
    let role = credit.roles()[0];
    let uid = release.uid_mut(cap);
    if (!df::exists(uid, ReleaseCreditsKey())) {
        df::add(uid, ReleaseCreditsKey(), ReleaseCredits { credits: vec_map::empty() });
    };
    let record: &mut ReleaseCredits = df::borrow_mut(uid, ReleaseCreditsKey());
    assert!(record.credits.length() < MAX_CREDITS, ETooManyCredits);
    assert!(!record.credits.contains(&party_id), EPartyAlreadyCredited);
    record.credits.insert(party_id, credit);
    emit(ReleaseCreditAddedEvent { release_id, party_id, display_name, role });
}
```

Guard order: role count, then cap, then the stored record. `&Party` proves the Party exists, but **the credited Party's admin takes no part**. A release admin can bill any Party without its consent, so applications choose which billings to trust.

Capacity is checked before duplicates: re-crediting a present Party on a full release aborts with `ETooManyCredits`.

## Changing or Removing a Credit

`remove_credit(release, cap, party_id)` removes one Party's credit by ID. Removing the last credit removes the record. There is no update function, and nothing is a silent no-op: crediting a Party again, even identically, aborts.

To change a role or billing name, remove and re-add in the same transaction. The new credit moves to the end of the order, so re-add the credits after it too if order matters.

`credits(release)` returns the `&VecMap<ID, Credit<ReleasePartyRole>>` and aborts with `ENoCredits` when nothing is credited.

## Failure Cases

| Situation | Result |
| --- | --- |
| A credit with more than one role | `add_credit` aborts with `EInvalidCreditRoleCount` (4) before the cap is checked. |
| Another release's admin cap | `add_credit` and `remove_credit` abort with `miso_music::release::EUnauthorized` (0). |
| A release that already has 50 credits | `add_credit` aborts with `ETooManyCredits` (0). |
| A Party already credited | `add_credit` aborts with `EPartyAlreadyCredited` (1). |
| No credits on the release | `remove_credit` and `credits` abort with `ENoCredits` (2). |
| A Party that is not credited | `remove_credit` aborts with `EPartyNotFound` (3). |

An empty or over-long display name, no roles, or a repeated role abort earlier, in `credit::new`; see [Credit](/move/framework/credit/).

## Events

| Event | Fields |
| --- | --- |
| `ReleaseCreditAddedEvent` | `release_id`, `party_id`, `display_name`, `role` |
| `ReleaseCreditRemovedEvent` | `release_id`, `party_id` |

The credit order and `has_credits` follow from replaying these events in order.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x8c62907ff41e9a7dbd6b2ba6101a6e5d57e3cc85358daae1f45db04340373c89/contracts) `0x8c62907ff41e9a7dbd6b2ba6101a6e5d57e3cc85358daae1f45db04340373c89`
- [Testnet](https://suiscan.xyz/testnet/object/0xfe378d5b118e554597a6e6939ebd771e5d0080f1237579cf5fae74def639596e/contracts) `0xfe378d5b118e554597a6e6939ebd771e5d0080f1237579cf5fae74def639596e`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_credits/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_credits/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
