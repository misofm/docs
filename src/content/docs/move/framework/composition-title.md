---
title: Composition Title
description: Set the title of a written work.
---

`composition_title` stores a composition's preferred title so every application shows the same name. Only the composition admin can set or clear it.

## A Title Outside the Core

A core [Composition](/move/music-protocol/composition/) has no title. The admin of "I Will Always Love You" calls `set_title` with the `CompositionAdminCap` and the string `I Will Always Love You`. Any application can then read it.

```move
public struct CompositionTitleKey() has copy, drop, store;
```

The title is a `String` dynamic field on the composition's UID: at most one. It is stored as supplied; whitespace, case, and multi-byte UTF-8 are not trimmed or normalized. It has no economic or authorization meaning. Two compositions can share a title, so identify a work by its composition ID.

Recordings have no title. Display a recording as its composition's title, via `composition_id`.

## Setting the Title

Only the admin cap holder can write:

```move
public fun set_title(composition: &mut Composition, cap: &CompositionAdminCap, title: String) {
    let bytes = title.as_bytes();
    assert!(!bytes.is_empty(), EEmptyTitle);
    assert!(bytes.length() <= MAX_TITLE_LENGTH, ETitleTooLong);
    let composition_id = object::id(composition);
    let uid = composition.uid_mut(cap);
    if (df::exists(uid, CompositionTitleKey())) {
        let stored: &mut String = df::borrow_mut(uid, CompositionTitleKey());
        if (*stored == title) return;
        *stored = title;
    } else {
        df::add(uid, CompositionTitleKey(), title);
    };
    emit(CompositionTitleSetEvent { composition_id, title });
}
```

- **The value is checked before the cap.** An empty title or one over 300 bytes aborts with any cap. The bound counts bytes, so multi-byte scripts fit fewer characters.
- **Authorization is the core's.** `uid_mut(cap)` checks the capability against the work’s ID.
- **Only a change emits.** Setting the stored title writes and emits nothing. The first set always emits.

Set a title in the creating transaction, after `composition::new` and before `share`, or later to correct it. `clear_title(composition, cap)` checks the cap first. Clearing when no title exists is an authorized no-op that emits nothing.

The title is the cap holder's claim. It proves no rights in the work. Transferring the admin cap transfers the power to change it.

## Reading the Title

`has_title(composition)` and `title(composition)` are permissionless. `title` returns `&String` and aborts when none is attached, so check `has_title` first.

## Failure Cases

| Situation | Result |
| --- | --- |
| Reading `title` with no title attached | Aborts with `ENoTitle` (0). |
| `set_title` with an empty string | Aborts with `EEmptyTitle` (1), before the cap is checked. |
| `set_title` with more than 300 bytes | Aborts with `ETitleTooLong` (2), before the cap is checked. |
| A cap for a different composition | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |

## Events

| Event | Fields |
| --- | --- |
| `CompositionTitleSetEvent` | `composition_id`, `title` (the full new value); only when the stored title changes |
| `CompositionTitleClearedEvent` | `composition_id`; only when a title was removed |

These events rebuild every title. The payload omits the sender and admin cap ID.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x70456695676c1c8b47481e253ca3d040030565d8062f257115c67a7d440d1c7c/contracts) `0x70456695676c1c8b47481e253ca3d040030565d8062f257115c67a7d440d1c7c`
- [Testnet](https://suiscan.xyz/testnet/object/0xad531ffb69240ba50409239ce2fcb1af379539110e8ba0d37ee5b02fd4acae2d/contracts) `0xad531ffb69240ba50409239ce2fcb1af379539110e8ba0d37ee5b02fd4acae2d`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/composition_title/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/composition_title/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
