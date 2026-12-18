---
title: Genre
description: Create and look up genres by name.
---

`genre` is the shared vocabulary behind the recording, release, and party genre tags. Each `Genre` is a frozen object whose ID derives from its name.

## Genres Are Objects, Not Strings

Tagging *The Bodyguard* [Release](/move/music-protocol/release/) `SOUNDTRACK` copies no string. [`release_genre`](/move/framework/release-genre/) stores the ID of the frozen `Genre` named `SOUNDTRACK`. Every Release, Recording, or Party tagged `SOUNDTRACK` points at that object.

```move
public struct Genre has key {
    id: UID,
    name: String,
}

public struct GenreRegistry has key {
    id: UID,
}

public struct GenreKey(String) has copy, drop, store;
```

Each `Genre` is a derived object of the shared `GenreRegistry`, claimed with `GenreKey(name)`. Its ID is a pure function of registry ID and name: compute it with `derive_address(registry, name)`. Anyone can create a genre that does not exist yet.

`Genre` has only `key`. Without `store` it cannot be transferred or wrapped; without `drop` the creating transaction must consume it. `freeze_genre` (alias `genre.freeze()`) is the only public function taking a `Genre` by value, so every genre ends up frozen.

## Creating a Genre

```move
public fun new(registry: &mut GenreRegistry, name: String): Genre {
    assert!(!name.is_empty(), EEmptyName);
    assert!(name.length() <= MAX_NAME_LENGTH, ENameTooLong);
    let mut previous_underscore = true;
    name.as_bytes().do_ref!(|c| {
        let underscore = *c == 0x5F;
        assert!(underscore || (*c >= 0x41 && *c <= 0x5A), EInvalidNameChar);
        assert!(!(underscore && previous_underscore), EMisplacedUnderscore);
        previous_underscore = underscore;
    });
    assert!(!previous_underscore, EMisplacedUnderscore);
    let genre = Genre { id: claim(&mut registry.id, GenreKey(name)), name };
    let genre_id = object::id(&genre);
    emit(GenreCreatedEvent { genre_id, name });
    genre
}
```

A name is 1 to 64 bytes of uppercase words `A` to `Z` joined by single underscores, such as `DRUM_AND_BASS`. `_HIP_HOP` and `HIP__HOP` are rejected. `HIPHOP` and `HIP_HOP` are distinct genres; canonical naming is a curation concern.

To tag with a new genre, in one programmable transaction:

1. Call `genre::new(registry, name)`.
2. Call the extension's `add_genre` with the `&Genre`.
3. Call `genre.freeze()`.

If it exists, derive its address and pass the frozen `Genre` to `add_genre`.

## Who Uses It

Each extension takes a `&Genre` to add a tag, proving it against the vocabulary at write time. It stores the genre ID as a dynamic-field key and emits the name in its added event. Removal takes only the genre ID.

| Extension | Tags | Admin cap |
| --- | --- | --- |
| [`recording_genre`](/move/framework/recording-genre/) | a Recording | `RecordingAdminCap` |
| [`release_genre`](/move/framework/release-genre/) | a Release | `ReleaseAdminCap` |
| [`party_genre`](/move/framework/party-genre/) | a Party | `PartyAdminCap` |

## Failure Cases

| Situation | Result |
| --- | --- |
| An empty name | `new` aborts with `EEmptyName` (0). |
| A name longer than 64 bytes | `new` aborts with `ENameTooLong` (1). |
| A byte other than `A` to `Z` or `_` | `new` aborts with `EInvalidNameChar` (2). |
| A leading, trailing, or repeated underscore | `new` aborts with `EMisplacedUnderscore` (3). |
| A name that already exists | `new` aborts with `sui::derived_object::EObjectAlreadyExists`. |

## Events

| Event | Fields |
| --- | --- |
| `GenreCreatedEvent` | `genre_id`, `name` |

These events rebuild the vocabulary. `init` shares the `GenreRegistry` at publish and emits no event; take its ID from the publish transaction's effects.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xb9b00e0f9fb43a612ad0e2ed64debd9b24ccd7b4eae14d3e26d2d19acf1ea2b7/contracts) `0xb9b00e0f9fb43a612ad0e2ed64debd9b24ccd7b4eae14d3e26d2d19acf1ea2b7`
- [Testnet](https://suiscan.xyz/testnet/object/0xc29153eabb35e86341b7524051b68e9f6636a0df63ec1556ef84ed4d2eb313b6/contracts) `0xc29153eabb35e86341b7524051b68e9f6636a0df63ec1556ef84ed4d2eb313b6`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/genre/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/genre/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
