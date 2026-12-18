---
title: Cover Art
description: Value type for a still image plus an optional animation, referenced by Walrus blob IDs.
---

`CoverArt` is a value type that references a still image and an optional animation by Walrus blob ID. Use it to set or display artwork.

## A Still and an Optional Animation

A `CoverArt` for *The Bodyguard* soundtrack holds the blob IDs of the album cover and an optional animated version:

```move
public struct CoverArt has copy, drop, store {
    still_blob_id: u256,
    animated_blob_id: Option<u256>,
}
```

`CoverArt` is a plain value, not an object: no admin, ID, or events. Cover art is public, so both blobs should be unencrypted. The type lives here, not in the frozen core: a new cover format means a new package or standard, not a new core.

`new(still_blob_id, animated_blob_id)` never aborts. Views: `still_blob_id`, `animated_blob_id`.

**Nothing checks the blobs.** `new` does not check that a blob exists on Walrus, how long Walrus stores it, that it is an image, or that it is unencrypted. Clients must resolve each blob ID and handle a missing or unexpected blob. The extension that stores a `CoverArt` gates the write, not this package.

## Who Uses It

[`release_cover_art`](/move/framework/release-cover-art/) stores an `Option<CoverArt>` for the album cover and per-track overrides in a [`ReleaseTrackData<Option<CoverArt>>`](/move/framework/release-track-data/), set with the `ReleaseAdminCap`. Call `cover_art::new` and pass the result to `release_cover_art::set_cover` in the same programmable transaction. The extension's events carry the blob IDs, so an indexer need not read the Release.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xc0ad0f7bdbdac971c2903c95937fce1384e1eda76ed66f69ad1529528896171b/contracts) `0xc0ad0f7bdbdac971c2903c95937fce1384e1eda76ed66f69ad1529528896171b`
- [Testnet](https://suiscan.xyz/testnet/object/0x4adf883419c57021f65ee7dc41aeb154574a400171ca4d1c641212ec4cd59990/contracts) `0x4adf883419c57021f65ee7dc41aeb154574a400171ca4d1c641212ec4cd59990`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/cover_art/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/cover_art/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
