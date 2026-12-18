---
title: Party Name
description: Set or change a Party’s display name.
---

Use `party_name` to display a [Party](/move/party-protocol/) in a directory. A specific [recording credit](/move/framework/recording-credits/) can use a different name. Display the credited name on that recording.

## Identify the Party

Two people can share a name. Look up a Party by its ID and use the name only for display.

```move
public struct PartyNameKey() has copy, drop, store;
```

A Party has at most one name, under `PartyNameKey()`, separate from the [`party_profile`](/move/framework/party-profile/) card. A rename writes and emits only the name and never changes the Party ID.

## Setting the Name

The `PartyAdminCap` holder sets or replaces it:

```move
public fun set_name(party: &mut Party, cap: &PartyAdminCap, name: String) {
    assert!(!name.is_empty(), EEmptyName);
    assert!(name.length() <= MAX_NAME_LENGTH, ENameTooLong);
    let party_id = object::id(party);
    let uid = party.uid_mut(cap);
    if (df::exists(uid, PartyNameKey())) {
        let previous: &mut String = df::borrow_mut(uid, PartyNameKey());
        if (*previous == name) return;
        *previous = name;
    } else {
        df::add(uid, PartyNameKey(), name);
    };
    emit(PartyNameSetEvent { party_id, name });
}
```

Use 1–200 UTF-8 bytes. The contract checks length before checking the cap. Setting the current name writes and emits nothing.

A Party has no name until `set_name` runs. To avoid a shared, nameless Party, set it in the creating transaction:

1. Call `party::new` to get the Party and its admin cap.
2. Call `party_name::set_name` on the Party.
3. Call `share` on the Party and keep or transfer the cap.

`PartyCreatedEvent` is followed by `PartyNameSetEvent` in the same transaction.

`clear_name(party, cap)` removes the name and reclaims its storage; silent when none is set. Read with `has_name(party)` and `name(party)` (aborts when none is set).

## Names Are Claims

A name is an unverified claim by the admin cap holder. It proves no real-world identity, and two Parties with one name need not be the same entity. Treat the string as untrusted input when rendering. Trust Parties by ID.

## Failure Cases

| Situation | Result |
| --- | --- |
| An empty name | `set_name` aborts with `EEmptyName` (0) before the cap is checked. |
| A name longer than 200 bytes | `set_name` aborts with `ENameTooLong` (2). |
| Another Party's admin cap | `set_name` and `clear_name` abort with `miso_party::party::EUnauthorized` (0). |
| Reading a Party with no name | `name` aborts with `ENoName` (1). |

## Events

| Event | Fields |
| --- | --- |
| `PartyNameSetEvent` | `party_id`, `name`; only when the name changes |
| `PartyNameClearedEvent` | `party_id`; only when a name was removed |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x9cfba92f237a926a62aacc5b3213fdb46be3524510639946cfae7a4bf09394a2/contracts) `0x9cfba92f237a926a62aacc5b3213fdb46be3524510639946cfae7a4bf09394a2`
- [Testnet](https://suiscan.xyz/testnet/object/0x864e6a151ecc17c0146aa0b7a0b65642fe9f635a86cc1b6f18ca4d620aff4f08/contracts) `0x864e6a151ecc17c0146aa0b7a0b65642fe9f635a86cc1b6f18ca4d620aff4f08`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_name/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_name/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
