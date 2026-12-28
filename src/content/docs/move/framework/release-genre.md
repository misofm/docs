---
title: Release Genre
description: Tag a Release with genres from the shared genre vocabulary.
---

`release_genre` tags a [Release](/move/music-protocol/release/) with genres from the shared vocabulary. Use it to classify releases or read their classifications.

## A Product-Level Genre

Tagging *The Bodyguard* soundtrack `SOUNDTRACK` describes the release as a product. Its recordings can carry different genres through [`recording_genre`](/move/framework/recording-genre/).

Genres come from the [`genre`](/move/framework/genre/) vocabulary: frozen `Genre` objects named in uppercase words joined by single underscores, such as `DRUM_AND_BASS`, with an ID derived from the name. The release stores one dynamic field per genre ID, with value `true`:

```move
public struct ReleaseGenreKey(ID) has copy, drop, store;
```

There is no list object, order, or primary genre. To list genres, read the release's dynamic fields of name type `ReleaseGenreKey` over RPC, then resolve each ID to its `Genre` for the display name. `has_genre(release, genre_id)` checks one.

## Adding and Removing Genres

The `ReleaseAdminCap` holder adds a genre by passing the frozen `Genre` object:

```move
public fun add_genre(release: &mut Release, cap: &ReleaseAdminCap, genre: &Genre) {
    let release_id = object::id(release);
    let genre_id = object::id(genre);
    let uid = release.uid_mut(cap);
    assert!(!df::exists(uid, ReleaseGenreKey(genre_id)), EGenreAlreadyAdded);
    df::add(uid, ReleaseGenreKey(genre_id), true);
    emit(ReleaseGenreAddedEvent { release_id, genre_id, genre_name: *genre.name() });
}
```

`&Genre` guarantees every stored ID is a real vocabulary entry, not that it is curated: anyone can add a validated name with `genre::new`, and variants such as `HIPHOP` and `HIP_HOP` are distinct genres. Compute a name's ID offline with `genre::derive_address(registry, name)` and check it exists before building the transaction.

`remove_genre(release, cap, genre_id)` removes a tag by ID and needs no `Genre` object.

IDs are the vocabulary's own, so release genres join with [`recording_genre`](/move/framework/recording-genre/) and [`party_genre`](/move/framework/party-genre/) tags. A genre is the admin's claim. The protocol does not verify it.

## Failure Cases

| Situation | Result |
| --- | --- |
| Another release's admin cap | `add_genre` and `remove_genre` abort with `miso_music::release::EUnauthorized` (0) before any other check. |
| A genre the release already has | `add_genre` aborts with `EGenreAlreadyAdded` (0). |
| A genre the release does not have | `remove_genre` aborts with `EGenreNotFound` (1). |

## Events

| Event | Fields |
| --- | --- |
| `ReleaseGenreAddedEvent` | `release_id`, `genre_id`, `genre_name` |
| `ReleaseGenreRemovedEvent` | `release_id`, `genre_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x34f388ae6a399a318738daeaa981490bb4baeb76e36890f120bb966c177743d0/contracts) `0x34f388ae6a399a318738daeaa981490bb4baeb76e36890f120bb966c177743d0`
- [Testnet](https://suiscan.xyz/testnet/object/0x37b94dfb2a16f60aab595b0754e139a9bf58497b853cf2ae57ded2816bfc859c/contracts) `0x37b94dfb2a16f60aab595b0754e139a9bf58497b853cf2ae57ded2816bfc859c`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_genre/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_genre/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
