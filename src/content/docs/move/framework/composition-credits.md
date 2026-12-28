---
title: Composition Credits
description: Credit writers and their roles on a composition.
---

`composition_credits` stores one writing credit per [Party](/move/party-protocol/) on a [Composition](/move/music-protocol/composition/). Use it to set or show who wrote, arranged, adapted, or translated a work.

## Crediting a Writer

The admin of "I Will Always Love You" credits Dolly Parton's Party as `Songwriter` with display name `Dolly Parton`. The composition then holds a credit keyed by her Party ID:

```move
public struct CompositionCredits has store {
    credits: VecMap<ID, Credit<CompositionPartyRole>>,
}

public struct CompositionCreditsKey() has copy, drop, store;
```

One dynamic field on the composition, under `CompositionCreditsKey()`, maps each credited Party ID to its credit in insertion order: at most one credit per Party, at most 50 per composition. The first `add_credit` attaches the record. The `remove_credit` that empties it detaches it. `has_credits(composition)` is true exactly when a credit exists.

Each credit is a [`credit`](/move/framework/credit/) `Credit<Role>`: a display name of 1 to 200 bytes and one or more distinct roles. The display name is stored on the credit, not read from the Party, so it can differ from the Party's [name](/move/framework/party-name/).

## Roles

```move
public enum CompositionPartyRole has copy, drop, store {
    Adapter,
    Arranger,
    Composer,
    Lyricist,
    Songwriter,
    Translator,
}
```

The enum is closed. Build roles with constructors such as `composition_party_role::new_songwriter_role()`. A credit can combine roles, such as `Composer` and `Lyricist`. `credit::new` rejects duplicates, so a credit holds one to six. There is no publisher role: publishing interests are not recorded here. Roles are unit variants, encoded as their variant index in declaration order.

Recordings keep their own credits in [`recording_credits`](/move/framework/recording-credits/) and do not inherit the composition's.

## Adding and Removing Credits

In one programmable transaction, the composition admin:

1. Builds each role with its `composition_party_role::new_*_role()` constructor.
2. Calls `credit::new(display_name, roles)`.
3. Calls `add_credit(composition, cap, party, credit)` with the admin cap and the credited Party.

```move
public fun add_credit(
    composition: &mut Composition,
    cap: &CompositionAdminCap,
    party: &Party,
    credit: Credit<CompositionPartyRole>,
) {
    let composition_id = object::id(composition);
    let party_id = object::id(party);
    let display_name = *credit.display_name();
    let roles = *credit.roles();
    let uid = composition.uid_mut(cap);
    if (!df::exists(uid, CompositionCreditsKey())) {
        df::add(uid, CompositionCreditsKey(), CompositionCredits { credits: vec_map::empty() });
    };
    let record: &mut CompositionCredits = df::borrow_mut(uid, CompositionCreditsKey());
    assert!(record.credits.length() < MAX_CREDITS, ETooManyCredits);
    assert!(!record.credits.contains(&party_id), EPartyAlreadyCredited);
    record.credits.insert(party_id, credit);
    emit(CompositionCreditAddedEvent { composition_id, party_id, display_name, roles });
}
```

- **Only the composition's admin writes.** `uid_mut(cap)` checks the capability against the work’s ID.
- **The Party must exist but is not asked.** `add_credit` takes `&Party` and keys the credit by its object ID. The Party's admin does not sign. A credit is the composition admin's attribution, not the Party's acknowledgement. It confers no shares or royalties, and no economics read it.
- **Capacity is checked before duplicates.** At 50 credits, re-crediting a present Party reports `ETooManyCredits`.

There is no update function. To change a credit, call `remove_credit(composition, cap, party_id)` then `add_credit` with the new credit, in the same transaction so readers never see the Party uncredited. The re-added credit moves to the end of the order. Nothing is a silent no-op: crediting a Party twice (even identically) and removing an uncredited Party both abort.

## Reading Credits

`has_credits(composition)` and `credits(composition)` are permissionless. `credits` returns the `&VecMap<ID, Credit<CompositionPartyRole>>` in insertion order and aborts when no record is attached, so check `has_credits` first. Read `display_name()` and `roles()` from [`credit`](/move/framework/credit/).

## Failure Cases

| Situation | Result |
| --- | --- |
| `add_credit` with 50 credits already held | Aborts with `ETooManyCredits` (0). |
| Crediting a Party that already has a credit | `add_credit` aborts with `EPartyAlreadyCredited` (1). |
| `credits` or `remove_credit` with no record attached | Aborts with `ENoCredits` (2). |
| Removing a Party that has no credit | `remove_credit` aborts with `EPartyNotFound` (3). |
| An invalid display name, no roles, or a duplicate role | `credit::new` aborts; see [`credit`](/move/framework/credit/). |
| A cap for a different composition | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |

`add_credit` and `remove_credit` check the cap before any stored state.

## Events

| Event | Fields |
| --- | --- |
| `CompositionCreditAddedEvent` | `composition_id`, `party_id`, `display_name`, `roles` (in stored order) |
| `CompositionCreditRemovedEvent` | `composition_id`, `party_id` |

Each successful write emits exactly one event. Replay them in order to rebuild the credits and their order. The record exists while any replayed credit remains.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x4dfeeeba91f3edbd1240111b05abdada2875e3414b7a1d534e4781aede9e2208/contracts) `0x4dfeeeba91f3edbd1240111b05abdada2875e3414b7a1d534e4781aede9e2208`
- [Testnet](https://suiscan.xyz/testnet/object/0x0b7809b7cb80fbed980acaf5a4b501b3a1e0e09a1c212a03e95400e674f5116a/contracts) `0x0b7809b7cb80fbed980acaf5a4b501b3a1e0e09a1c212a03e95400e674f5116a`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/composition_credits/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/composition_credits/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
