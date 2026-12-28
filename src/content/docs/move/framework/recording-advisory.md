---
title: Recording Advisory
description: Mark explicit content on a recording.
---

Label a recording's content for listeners and storefronts, or read the label to badge and filter tracks. No advisory is not the same as `NotExplicit`.

## Two Values, or None

If the admin of Whitney Houston's recording of "I Will Always Love You" sets `NotExplicit`, a storefront shows no badge. If the admin sets nothing, no one has said anything. Do not treat the track as clean.

```move
public enum Advisory has copy, drop, store {
    Explicit,
    NotExplicit,
}
```

A recording holds at most one `Advisory`, under the `RecordingAdvisoryKey()` dynamic field. An absent field means no advisory is asserted: `has_advisory` returns `false`. A clean edit of an explicit recording is its own Recording, marked `NotExplicit`.

Move enums cannot be constructed or matched outside their module. Build with `explicit()` or `not_explicit()`. Test with `is_explicit` or `is_not_explicit`. In a programmable transaction, call the constructor first and pass its result to `set_advisory`.

## Setting and Clearing

`set_advisory` takes the recording's `RecordingAdminCap` and writes through the core's [`uid_mut`](/move/music-protocol/recording/):

```move
public fun set_advisory(recording: &mut Recording, cap: &RecordingAdminCap, advisory: Advisory) {
    let recording_id = object::id(recording);
    let uid = recording.uid_mut(cap);
    if (df::exists(uid, RecordingAdvisoryKey())) {
        let current: &mut Advisory = df::borrow_mut(uid, RecordingAdvisoryKey());
        if (*current == advisory) return;
        *current = advisory;
    } else {
        df::add(uid, RecordingAdvisoryKey(), advisory);
    };
    emit(RecordingAdvisorySetEvent { recording_id, advisory });
}
```

Only the recording's `RecordingAdminCap` can write; owning shares does not authorize a write. Setting the held value writes and emits nothing. `clear_advisory(recording, cap)` removes the field and emits `RecordingAdvisoryClearedEvent`.

Reads are permissionless. `advisory(recording)` aborts when there is none, so check `has_advisory` first, or read the dynamic field off-chain.

The advisory is the admin's statement, unchecked against the audio. There is no release-level advisory: to badge a release, read each track's recording.

## Failure Cases

| Situation | Result |
| --- | --- |
| Reading a recording with no advisory | `advisory` aborts with `ENoAdvisory` (0). |
| A cap for another recording | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |
| Setting the value already held | No write and no event. |
| Clearing a recording with no advisory | No write and no event. |

## Events

| Event | Fields |
| --- | --- |
| `RecordingAdvisorySetEvent` | `recording_id`, `advisory`, which serializes as its variant index: `Explicit` 0, `NotExplicit` 1 |
| `RecordingAdvisoryClearedEvent` | `recording_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x3eba2e07214ecccfce79c75a489f53a190ef95bae3e0254713fa8e8aacc64763/contracts) `0x3eba2e07214ecccfce79c75a489f53a190ef95bae3e0254713fa8e8aacc64763`
- [Testnet](https://suiscan.xyz/testnet/object/0x4c4edd5fde48308958539c29d4689c132399edc7222dc6164880aa107316d414/contracts) `0x4c4edd5fde48308958539c29d4689c132399edc7222dc6164880aa107316d414`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_advisory/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_advisory/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
