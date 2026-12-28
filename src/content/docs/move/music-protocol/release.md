---
title: Release
description: Group recordings into an ordered single, EP, or album.
---

A release stores an immutable track list. One recording can appear on multiple releases, such as a single and a later album. Each recording can appear only once per release.

```move
public struct Release has key {
    id: UID,
    recording_ids: vector<ID>,
}
```

## Build the track list

Create each `ReleaseTrack` from a reference to a recording. The wrapper proves the recording exists. It grants no permission to distribute it.

```move
public fun new_release_track(recording: &Recording): ReleaseTrack {
    ReleaseTrack { recording_id: object::id(recording) }
}
```

Pass the ordered vector to `release::new(tracks, ctx)`. Keep the returned `ReleaseAdminCap` and call `release::share`. The checks for duplicates preserve the original playback order. The core creates no release shares.

| Abort | How to fix it |
| --- | --- |
| `EUnauthorized` (0) | Supply the cap with this release’s ID to `uid_mut`. |
| `ENoTracks` (1) | Include at least one recording. |
| `ETooManyTracks` (2) | Limit the list to 255 tracks. |
| `EDuplicateRecording` (3) | Remove repeated recording IDs. |

## Authorization lives in a release license

Use a [Release License](/move/framework/release-license/) to set one split per track and collect each recording admin’s consent. A fully authorized license is permanent. A [Pressing](/move/framework/record/) sets the edition and copy limit. Its admin decides whether [sales](/move/framework/record-sale/) or [complimentary deliveries](/move/framework/record-delivery/) can issue copies.

To change track order, create a new release. To change just the cover, edit [Release Cover Art](/move/framework/release-cover-art/).

## Verify creation

Read the creation event from the successful transaction. Save the object and cap IDs separately.

```move
public struct ReleaseCreatedEvent has copy, drop {
    release_id: ID,
    release_admin_cap_id: ID,
    recording_ids: vector<ID>,
}
```

## Source

[Move module](https://github.com/misofm/music-protocol/blob/824594399a0c0f7de15e96800bbcbbb3427be6d2/sources/release.move) · [Tests](https://github.com/misofm/music-protocol/tree/824594399a0c0f7de15e96800bbcbbb3427be6d2/tests) · [Package IDs](/move/music-protocol/integrating/#check-package-ids)

Excerpts from `misofm/music-protocol` at `824594399a0c0f7de15e96800bbcbbb3427be6d2`. © Miso Labs, Inc. [Apache-2.0](https://github.com/misofm/music-protocol/blob/824594399a0c0f7de15e96800bbcbbb3427be6d2/LICENSE).
