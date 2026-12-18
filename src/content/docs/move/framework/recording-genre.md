---
title: Recording Genre
description: Classify a recording under genres from the shared vocabulary, set by its admin.
---

`recording_genre` stores genre references on a recording for browsing and search. Every genre must come from the [`genre`](/move/framework/genre/) vocabulary.

## Genre Belongs to the Recording

Whitney Houston's recording of "I Will Always Love You" adds `POP` and `SOUL`; Dolly Parton's adds `COUNTRY`. The masters share a composition but are classified separately by their own admins. A recording's genres travel with it across every release.

A release such as *The Bodyguard* soundtrack can carry product-level genres through [`release_genre`](/move/framework/release-genre/). To resolve a track's genre, read the recording's genres first and fall back to the release's only when it has none (README recommendation).

## Storage

```move
public struct RecordingGenreKey(ID) has copy, drop, store;
```

Each genre is one dynamic field on the recording, keyed by the `Genre` object's ID, with value `true`. No on-chain list, ordering, or primary genre. `has_genre(recording, genre_id)` checks one genre. To list all, list the recording's dynamic fields of key type `RecordingGenreKey`.

## Adding and Removing Genres

`add_genre` takes the `RecordingAdminCap` and the `Genre` object:

```move
public fun add_genre(recording: &mut Recording, cap: &RecordingAdminCap, genre: &Genre) {
    let recording_id = object::id(recording);
    let genre_id = object::id(genre);
    let uid = recording.uid_mut(cap);
    assert!(!df::exists(uid, RecordingGenreKey(genre_id)), EGenreAlreadyAdded);
    df::add(uid, RecordingGenreKey(genre_id), true);
    emit(RecordingGenreAddedEvent { recording_id, genre_id, genre_name: *genre.name() });
}
```

- **Only vocabulary genres can be added.** The ID comes from a `&Genre`, a frozen object.
- **Only the recording's admin can write.** The core checks the recording ID on the cap at runtime.
- **The event carries the name.** `genre_name` is copied from the `Genre`; indexers need no lookup.

Anyone can create a missing genre. `genre::new` returns the `Genre` and `genre::freeze_genre` must consume it in the same transaction, so run `add_genre` between them in one programmable transaction. A `Genre` from a different `genre` deployment has a different type and is rejected.

`remove_genre(recording, cap, genre_id)` takes only the genre ID, removes its field, and emits `RecordingGenreRemovedEvent`.

## Failure Cases

| Situation | Result |
| --- | --- |
| Adding a genre already on the recording | `add_genre` aborts with `EGenreAlreadyAdded` (0). |
| Removing a genre not on the recording | `remove_genre` aborts with `EGenreNotFound` (1). |
| A cap for another recording | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |

## Events

| Event | Fields |
| --- | --- |
| `RecordingGenreAddedEvent` | `recording_id`, `genre_id`, `genre_name` |
| `RecordingGenreRemovedEvent` | `recording_id`, `genre_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x911133f859d24cde5a2d38ea0cf03a732262db4018961b17b78624f5d0659806/contracts) `0x911133f859d24cde5a2d38ea0cf03a732262db4018961b17b78624f5d0659806`
- [Testnet](https://suiscan.xyz/testnet/object/0xa986ea5cb2ba11847980159c8e0d7de6edd20d19bd635808cd66b846c92e6b69/contracts) `0xa986ea5cb2ba11847980159c8e0d7de6edd20d19bd635808cd66b846c92e6b69`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_genre/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_genre/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
