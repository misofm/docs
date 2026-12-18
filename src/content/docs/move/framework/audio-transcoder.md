---
title: Audio Transcoder
description: Request an encrypted stream and a public preview from one master.
---

A recording administrator selects a verified master and a preview interval measured in samples per channel. For the first 30 seconds at 48 kHz, use `0` and `1440000` if the master is long enough.

1. Call `request_transcode` with `start_sample < end_sample <= samples_per_channel`. The request pins the preview range and the [enclave image](/move/framework/enclave/).
2. The enclave uses the [master grant](/move/framework/recording-master-access/) to read the audio and signs the result.
3. Call `verify_transcode` with the signed result. It checks the recording, source digest, and granted range, and consumes the grant. Store the result with [add_transcode](/move/framework/recording-transcode/).

The stream quilt uses a sealed key. The preview is public. If the policy image changes, review the new image and issue a fresh request.

## Move reference

### `audio_transcoder::audio_transcoder`

| Call | Returns |
| --- | --- |
| `transcode_terms(start_sample: u64, end_sample: u64)` | `vector<u8>` |
| `verify_transcode(policy: &EnclavePolicy<AUDIO_TRANSCODER>, recording: &mut Recording, cap: &RecordingAdminCap, recording_id: address, master_blob_id: u256, source_pcm_digest: vector<u8>, quilt_blob_id: u256, sealed_dek: vector<u8>, preview_start_sample: u64, preview_end_sample: u64, preview_blob_id: u256, pk: vector<u8>, timestamp_ms: u64, signature: vector<u8>)` | `RecordingTranscode<AudioTranscoder>` |
| `request_transcode(recording: &mut Recording, cap: &RecordingAdminCap, policy: &EnclavePolicy<AUDIO_TRANSCODER>, master_blob_id: u256, start_sample: u64, end_sample: u64)` | `()` |

| Event | Fields |
| --- | --- |
| `TranscodeVerifiedEvent` | `pk: vector<u8>, policy_version: u64, verified_at_ms: u64, recording_id: ID, master_blob_id: u256, data: WalrusBlob, preview: RecordingPreview` |

**Abort codes**

`0` EInvalidRange · `1` EWrongRecording · `2` ESourceMismatch · `3` ERangeMismatch

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x3b5d717b70ec05bdd198c9473bc64ae138fe494612ecfe2251c38606f41d51fe/contracts) `0x3b5d717b70ec05bdd198c9473bc64ae138fe494612ecfe2251c38606f41d51fe`
- [Testnet](https://suiscan.xyz/testnet/object/0x6ceaead7765cc3693c21e131f739021081559d8c6f8a098d72ca972941f59d0c/contracts) `0x6ceaead7765cc3693c21e131f739021081559d8c6f8a098d72ca972941f59d0c`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_transcoder/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_transcoder/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
