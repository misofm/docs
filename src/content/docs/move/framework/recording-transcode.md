---
title: Recording Transcode
description: Attach a streaming rendition and preview to a recording master.
---

Use encrypted data for the stream and unencrypted data for the preview. Choose a preview start sample strictly below its end sample. Combine it with the stream data using the transcoder witness, or use the [verified transcoder](/move/framework/audio-transcoder/) to construct both.

Pass the matching `RecordingAdminCap` to `add_transcode`. The master must exist. Adding another rendition of the same type for the same master replaces it. Read the latest quilt ID before [requesting access](/move/framework/recording-transcode-access/).

`remove_transcode` fails while the recording has release authorizations. Check distribution commitments before publishing a rendition.

## Check stream encryption

```move
public fun new<Transcoder: drop>(
    _: Transcoder,
    data: WalrusBlob,
    preview: RecordingPreview,
): RecordingTranscode<Transcoder> {
    assert!(data.blob_confidentiality().is_encrypted(), EUnencryptedTranscode);
    RecordingTranscode { data, preview }
}
```

## Move reference

### `recording_transcode::recording_transcode`

| Call | Returns |
| --- | --- |
| `new<Transcoder: drop>(_: Transcoder, data: WalrusBlob, preview: RecordingPreview)` | `RecordingTranscode<Transcoder>` |
| `new_preview(start_sample: u64, end_sample: u64, data: WalrusBlob)` | `RecordingPreview` |
| `has_transcode(recording: &Recording, master_blob_id: u256)` | `bool` |
| `transcode<Transcoder>(recording: &Recording, master_blob_id: u256)` | `&RecordingTranscode<Transcoder>` |
| `data<Transcoder>(self: &RecordingTranscode<Transcoder>)` | `&WalrusBlob` |
| `preview<Transcoder>(self: &RecordingTranscode<Transcoder>)` | `&RecordingPreview` |
| `start_sample(preview: &RecordingPreview)` | `u64` |
| `end_sample(preview: &RecordingPreview)` | `u64` |
| `preview_data(preview: &RecordingPreview)` | `&WalrusBlob` |
| `add_transcode<Transcoder>(recording: &mut Recording, cap: &RecordingAdminCap, master_blob_id: u256, transcode: RecordingTranscode<Transcoder>)` | `()` |
| `remove_transcode<Transcoder>(recording: &mut Recording, cap: &RecordingAdminCap, master_blob_id: u256)` | `RecordingTranscode<Transcoder>` |

| Event | Fields |
| --- | --- |
| `RecordingTranscodeSetEvent<phantom Transcoder>` | `recording_id: ID, master_blob_id: u256, data: WalrusBlob, preview: RecordingPreview` |
| `RecordingTranscodeRemovedEvent<phantom Transcoder>` | `recording_id: ID, master_blob_id: u256` |

**Abort codes**

`0` ETranscodeNotFound · `1` EMasterNotFound · `2` EUnencryptedTranscode · `3` EEncryptedPreview · `4` EInvalidRange · `5` ETranscodeOfAnotherType · `6` EReleaseAuthorized

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x22195cc59258185232c249c4d33ae8236e4f29818b4d43ad56496a441029b38f/contracts) `0x22195cc59258185232c249c4d33ae8236e4f29818b4d43ad56496a441029b38f`
- [Testnet](https://suiscan.xyz/testnet/object/0x1378801068fe860de1e3d970b5cc36ee7581fbbb3481c9ccd9236f75f050d62a/contracts) `0x1378801068fe860de1e3d970b5cc36ee7581fbbb3481c9ccd9236f75f050d62a`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_transcode/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_transcode/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
