---
title: Release Track Iterator
description: Enforce one step per track in release order.
---

`ReleaseTrackIterator<Witness>` walks a release's tracks in order in one programmable transaction and cannot finish until every track is visited. Use it when your package must act on every track. It stores nothing and emits no events.

## Process every track

For a four-track EP, your transaction can call an action four times. The iterator gives your module the next recording ID in release order. If a caller stops after three calls, the transaction fails when it tries to finish.

Use this pattern when a package needs to enforce the order and number of steps in a programmable transaction. To distribute revenue by address, call [Release License](/move/framework/release-license/) directly.

## The Iterator

```move
public struct ReleaseTrackIterator<phantom Witness> {
    release_id: ID,
    recording_ids: vector<ID>,
    position: u8,
}
```

No abilities: it is a hot potato that cannot be stored, copied, or dropped, and the transaction fails unless `finish` consumes it. It copies the release's recording IDs at start, which stay accurate because a core [Release](/move/music-protocol/release/) never changes its track list. `position` is the index of the next track. A release has at most 255 tracks, so positions and counts are `u8`.

```move
public fun new<Witness: drop>(release: &Release, _: Witness): ReleaseTrackIterator<Witness> {
    ReleaseTrackIterator {
        release_id: object::id(release),
        recording_ids: *release.recording_ids(),
        position: 0,
    }
}

public fun next<Witness: drop>(self: &mut ReleaseTrackIterator<Witness>, _: Witness): ID {
    assert!((self.position as u64) < self.recording_ids.length(), ENoTracksRemaining);
    let recording_id = self.recording_ids[self.position as u64];
    self.position = self.position + 1;
    recording_id
}

public fun finish<Witness: drop>(self: ReleaseTrackIterator<Witness>, _: Witness) {
    let ReleaseTrackIterator { recording_ids, position, .. } = self;
    assert!((position as u64) == recording_ids.length(), ETracksRemaining);
}
```

- **Only the consuming module drives it.** Each function takes a `Witness` that only the defining module can construct. Unless that module hands out its witness, only it can start, advance, or finish its iterators.
- **Tracks come in order, each once.** `next` returns the ID at `position` and advances by one. No skipping or rewinding.
- **Every track is visited.** `finish` aborts unless `position` has reached the end. Nothing else can discard the hot potato.

`release_id`, `position`, and `remaining` (tracks not yet visited) are permissionless views. Iterators with different witness types over the same release advance independently.

## Using It in a Package

Define a witness with `drop`. Usually wrap the iterator in your own hot potato beside the state each step needs, such as the `Balance<Currency>` being distributed. Expose three functions, called in order:

1. Call `new(release, Witness())` and return the wrapper.
2. Call `next(Witness())` once per track. Check the returned ID and perform the action.
3. Unwrap the result, settle remaining state, and call `finish(Witness())`.

**Check the recording at each step.** `next` returns only an ID and the iterator never sees the `Recording` or pool passed to the step. Check that the object is the track `next` returned, for example `object::id(recording) == recording_id`. Otherwise a caller can pass a different recording at each step.

**Keep the witness private.** A public function returning the witness, or a witness type anyone can construct, lets any caller drive your iterators and defeats the ordering guarantee.

To store a value for each recording in playback order, use [Release Track Data](/move/framework/release-track-data/).

## Failure Cases

| Situation | Result |
| --- | --- |
| `next` after the last track | Aborts with `ENoTracksRemaining` (0). |
| `finish` before every track has been visited | Aborts with `ETracksRemaining` (1). |
| A transaction that ends without calling `finish` | The transaction fails to execute; nothing applies. |

## Events

None. The consuming package emits events for what it does at each track.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x83c0d65a05cc46a4c3acef209c9f5d9c1fae1726db9ea6ad9697c927acd1281a/contracts) `0x83c0d65a05cc46a4c3acef209c9f5d9c1fae1726db9ea6ad9697c927acd1281a`
- [Testnet](https://suiscan.xyz/testnet/object/0xe2ce3d85cdbc7a372603b55e7e3994fe4c6d7584ff6f8119df0c9241772288a8/contracts) `0xe2ce3d85cdbc7a372603b55e7e3994fe4c6d7584ff6f8119df0c9241772288a8`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_track_iterator/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_track_iterator/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
