---
title: Recording Master
description: Attach verified source audio to a recording by blob ID.
---

Pass a mutable recording, its `RecordingAdminCap` and an [Audio](/move/framework/audio/) value to `add_master`. Use the Walrus blob ID as a `u256`. The same recording can have several masters, each with a distinct blob ID.

Check `has_master` before reading. `master` and `remove_master` need the stored verifier, format, and layout types. Removing the entry changes the recording’s metadata. It does not erase bytes from Walrus. Manage [decryption access](/move/framework/recording-master-access/) separately.

## Read a verified master

```move
public fun master<AudioVerifier, Format: store + drop, Layout: store + drop>(
    recording: &Recording,
    blob_id: u256,
): &Audio<AudioVerifier, Format, Layout> {
    assert!(has_master(recording, blob_id), EMasterNotFound);
    df::borrow(recording.uid(), RecordingMasterKey(blob_id))
}
```

## Move reference

### `recording_master::recording_master`

| Call | Returns |
| --- | --- |
| `has_master(recording: &Recording, blob_id: u256)` | `bool` |
| `master<AudioVerifier, Format: store + drop, Layout: store + drop>(recording: &Recording, blob_id: u256)` | `&Audio<AudioVerifier, Format, Layout>` |
| `add_master<AudioVerifier, Format: store + drop, Layout: store + drop>(recording: &mut Recording, cap: &RecordingAdminCap, audio: Audio<AudioVerifier, Format, Layout>)` | `()` |
| `remove_master<AudioVerifier, Format: store + drop, Layout: store + drop>(recording: &mut Recording, cap: &RecordingAdminCap, blob_id: u256)` | `Audio<AudioVerifier, Format, Layout>` |

| Event | Fields |
| --- | --- |
| `RecordingMasterAddedEvent<phantom AudioVerifier, phantom Format, phantom Layout>` | `recording_id: ID, blob_id: u256` |
| `RecordingMasterRemovedEvent<phantom AudioVerifier, phantom Format, phantom Layout>` | `recording_id: ID, blob_id: u256` |

**Abort codes**

`0` EMasterNotFound · `1` EMasterAlreadyAdded

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x80f85ed65ba3add3992503bb8c39d05dd072db00e58c43e55c1cf4e6e90939c5/contracts) `0x80f85ed65ba3add3992503bb8c39d05dd072db00e58c43e55c1cf4e6e90939c5`
- [Testnet](https://suiscan.xyz/testnet/object/0x9ec257d87a1eecf8503a0d2df900fdc79e99f869d32f42a4442138a7f5f4bc81/contracts) `0x9ec257d87a1eecf8503a0d2df900fdc79e99f869d32f42a4442138a7f5f4bc81`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_master/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_master/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
