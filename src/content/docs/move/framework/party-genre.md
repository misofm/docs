---
title: Party Genre
description: Tag a Party with genres from the shared genre vocabulary.
---

`party_genre` tags a [Party](/move/party-protocol/) with genres from the shared vocabulary. Use it to show or set the genres an artist or other Party works in.

## Genre Tags on a Party

Tagging Dolly Parton's Party `COUNTRY` is the admin's display claim about the Party as a whole, separate from release and recording genres.

Genres come from the [`genre`](/move/framework/genre/) vocabulary: frozen `Genre` objects named in uppercase words joined by single underscores, such as `DRUM_AND_BASS`, with an ID derived from the name. The Party stores one dynamic field per genre ID, with value `true`:

```move
public struct PartyGenreKey(ID) has copy, drop, store;
```

There is no list object or ranking. A "primary genre" is a client convention. To list genres, read the Party's dynamic fields of name type `PartyGenreKey` over RPC, then resolve each ID to its `Genre` for the display name. `has_genre(party, genre_id)` checks one.

## Adding and Removing Genres

The `PartyAdminCap` holder adds a genre by passing the frozen `Genre` object:

```move
public fun add_genre(party: &mut Party, cap: &PartyAdminCap, genre: &Genre) {
    let party_id = object::id(party);
    let genre_id = object::id(genre);
    let uid = party.uid_mut(cap);
    assert!(!df::exists(uid, PartyGenreKey(genre_id)), EGenreAlreadyAdded);
    df::add(uid, PartyGenreKey(genre_id), true);
    emit(PartyGenreAddedEvent { party_id, genre_id, genre_name: *genre.name() });
}
```

`&Genre` guarantees every stored ID is a real vocabulary entry, not that it is curated: anyone can add a validated name with `genre::new`, and variants such as `HIPHOP` and `HIP_HOP` are distinct genres. Compute a name's ID offline with `genre::derive_address(registry, name)`.

`remove_genre(party, cap, genre_id)` removes a tag by ID and needs no `Genre` object.

IDs are the vocabulary's own, so Party genres join with [`release_genre`](/move/framework/release-genre/) and [`recording_genre`](/move/framework/recording-genre/) tags.

## Failure Cases

| Situation | Result |
| --- | --- |
| Another Party's admin cap | `add_genre` and `remove_genre` abort with `miso_party::party::EUnauthorized` (0) before any other check. |
| A genre the Party already has | `add_genre` aborts with `EGenreAlreadyAdded` (0). |
| A genre the Party does not have | `remove_genre` aborts with `EGenreNotFound` (1). |

## Events

| Event | Fields |
| --- | --- |
| `PartyGenreAddedEvent` | `party_id`, `genre_id`, `genre_name` |
| `PartyGenreRemovedEvent` | `party_id`, `genre_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xb374c2b4b3e23342ed046ed06e029e551ae2d696f42e6a68314f2f0cf3bd54a1/contracts) `0xb374c2b4b3e23342ed046ed06e029e551ae2d696f42e6a68314f2f0cf3bd54a1`
- [Testnet](https://suiscan.xyz/testnet/object/0x0d5db0a852c23084fe50a984a9db5ea8d1522f3703f56382e4b313dbcf8d8d3d/contracts) `0x0d5db0a852c23084fe50a984a9db5ea8d1522f3703f56382e4b313dbcf8d8d3d`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_genre/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_genre/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
