---
title: Credit
description: Store a display name and distinct roles in a credit.
---

`credit` defines `Credit<Role>`, the value the composition, recording, and release credits extensions store: a display name plus one or more distinct roles.

## One Value, Three Role Types

Dolly Parton is credited as songwriter on the [Composition](/move/music-protocol/composition/) of "I Will Always Love You", Whitney Houston as artist on her [Recording](/move/music-protocol/recording/). Both are a `Credit`, with a role vocabulary per work type:

```move
public struct Credit<Role: copy + drop + store> has copy, drop, store {
    display_name: String,
    roles: vector<Role>,
}
```

`Credit` is a plain value, not an object: no admin, ID, or events. `display_name` is how the credit reads on that work. It is not checked against the Party's name in [`party_name`](/move/framework/party-name/). `Role` is the extension's role enum:

| Extension | Stored as | Role type | Extra limits |
| --- | --- | --- | --- |
| [`composition_credits`](/move/framework/composition-credits/) | `VecMap<ID, Credit<CompositionPartyRole>>` on a Composition | `CompositionPartyRole` | none beyond `credit` |
| [`recording_credits`](/move/framework/recording-credits/) | `VecMap<ID, Credit<RecordingPartyRole>>` on a Recording | `RecordingPartyRole` | at most 10 roles, not both primary and featured |
| [`release_credits`](/move/framework/release-credits/) | `VecMap<ID, Credit<ReleasePartyRole>>` on a Release | `ReleasePartyRole` | exactly one role |

Each extension keys its map by Party ID: one credit per Party per work. Attaching one requires the work's admin cap and a reference to the Party.

## Constructing a Credit

`new` is public: anyone can build a `Credit`. The extension call that attaches it is the gate.

```move
public fun new<Role: copy + drop + store>(display_name: String, roles: vector<Role>): Credit<Role> {
    assert!(!display_name.is_empty(), EEmptyDisplayName);
    assert!(display_name.length() <= MAX_DISPLAY_NAME_LENGTH, EDisplayNameTooLong);
    assert!(roles.length() >= MIN_ROLES, EEmptyRoles);
    assert!(roles.length() <= MAX_ROLES, ETooManyRoles);
    let mut seen = vec_set::empty();
    roles.do_ref!(|role| {
        assert!(!seen.contains(role), ERoleAlreadyAdded);
        seen.insert(*role);
    });
    Credit { display_name, roles }
}
```

The display name is non-empty and at most 200 bytes of UTF-8, not 200 characters. A credit has 1 to 50 distinct roles, kept in the order given. Extensions apply tighter limits.

A `Credit` has no setters. To change one, the work's admin calls the extension's `remove_credit` then `add_credit`, in one transaction. Views: `display_name` and `roles`.

In a programmable transaction, call the extension's role constructors, then `credit::new`, then the extension's `add_credit` with the work, its admin cap, and the Party.

## Failure Cases

| Situation | Result |
| --- | --- |
| A display name longer than 200 bytes | `new` aborts with `EDisplayNameTooLong` (0). |
| An empty display name | `new` aborts with `EEmptyDisplayName` (1). |
| No roles | `new` aborts with `EEmptyRoles` (2). |
| More than 50 roles | `new` aborts with `ETooManyRoles` (3). |
| The same role twice | `new` aborts with `ERoleAlreadyAdded` (4). |

## Events

`credit` emits no events. Each credits extension's added event carries the work ID, the Party ID, the display name, and the roles (`role` for `release_credits`).

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x0d130ab7ef0625ca1483a573aaba127d2cb650786b200c7ea50f12a64cc8c433/contracts) `0x0d130ab7ef0625ca1483a573aaba127d2cb650786b200c7ea50f12a64cc8c433`
- [Testnet](https://suiscan.xyz/testnet/object/0x2758480a4098ee3bd496064b571ce0dac3adde0299b96ce02cfa0263ff119d1b/contracts) `0x2758480a4098ee3bd496064b571ce0dac3adde0299b96ce02cfa0263ff119d1b`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/credit/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/credit/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
