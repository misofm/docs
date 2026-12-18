---
title: Recording
description: Connect a master to its composition and manage its audio and credits.
---

Each recording links to one existing composition. Register a new recording for another performance or mix that needs its own ownership or licensing history.

```move
public struct Recording has key {
    id: UID,
    composition_id: ID,
}
```

## Create the recording

Pass a reference to the [composition](/move/music-protocol/composition/). Its admin cap isn’t required. The stored composition ID is permanent. Check the song before signing.

```move
public fun new(composition: &Composition, ctx: &mut TxContext): (Recording, RecordingAdminCap) {
    let composition_id = object::id(composition);
    let (recording, cap) = new_internal!(object::new(ctx), composition_id);
    emit(RecordingCreatedEvent {
        recording_id: object::id(&recording),
        recording_admin_cap_id: object::id(&cap),
        composition_id,
    });
    (recording, cap)
}
```

Keep the `RecordingAdminCap` and call `recording::share`. Use the cap for [credits](/move/framework/recording-credits/), [masters](/move/framework/recording-master/) and [license approvals](/move/framework/release-license/). Passing another recording’s cap to `uid_mut` aborts with `EUnauthorized` (0).

## Recording shares

Use [Recording Share](/move/framework/recording-share/) to issue shares for this master. Its issuance is independent of the song’s. A recording’s link to a composition creates no automatic payment obligation. Use [Recording Revenue Share](/move/framework/recording-revenue-share/) to allocate part of this issuance to the composition.

## Include the master in a release

A release coordinator can [list this recording](/move/music-protocol/release/) by reference. The recording admin must separately approve the release and its full split vector before the framework can issue Records.

## Verify creation

Read the creation event from the successful transaction. Save the object and cap IDs separately.

```move
public struct RecordingCreatedEvent has copy, drop {
    recording_id: ID,
    recording_admin_cap_id: ID,
    composition_id: ID,
}
```

## Source

[Move module](https://github.com/misofm/music-protocol/blob/824594399a0c0f7de15e96800bbcbbb3427be6d2/sources/recording.move) · [Tests](https://github.com/misofm/music-protocol/tree/824594399a0c0f7de15e96800bbcbbb3427be6d2/tests) · [Package IDs](/move/music-protocol/integrating/#check-package-ids)

Excerpts from `misofm/music-protocol` at `824594399a0c0f7de15e96800bbcbbb3427be6d2`. © Miso Labs, Inc. [Apache-2.0](https://github.com/misofm/music-protocol/blob/824594399a0c0f7de15e96800bbcbbb3427be6d2/LICENSE).
