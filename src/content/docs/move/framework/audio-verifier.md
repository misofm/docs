---
title: Audio Verifier
description: Check a signed PCM analysis before attaching a master.
---

Call `verify_audio` with the target recording, the verifier’s shared [enclave policy](/move/framework/enclave/), and the signed audio analysis. Check the recording address, Walrus blob ID, sealed key, PCM digest, and channel order against the upload.

The signature binds the analysis to the recording. The layout must have one entry per channel. Pass the resulting [Audio](/move/framework/audio/) value to [add_master](/move/framework/recording-master/) with the matching recording admin cap. Verification covers the submitted audio metadata. Confirm authorship and distribution rights separately.

## Move reference

### `audio_verifier::audio_verifier`

| Call | Returns |
| --- | --- |
| `verify_audio(policy: &EnclavePolicy<AUDIO_VERIFIER>, recording: &mut Recording, cap: &RecordingAdminCap, recording_id: address, channels: u8, bit_depth: u8, sample_rate_hz: u32, samples_per_channel: u64, pcm_digest: vector<u8>, channel_layout: vector<u8>, blob_id: u256, sealed_dek: vector<u8>, pk: vector<u8>, timestamp_ms: u64, signature: vector<u8>)` | `()` |

| Event | Fields |
| --- | --- |
| `AudioVerifiedEvent` | `pk: vector<u8>, policy_version: u64, verified_at_ms: u64, recording_id: ID, format: Pcm, layout: ChannelLayout, data: WalrusBlob` |

**Abort codes**

`0` ELayoutMismatch · `1` EWrongRecording

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xf985fdc1a51c6fbb0c58f0efa2849d39b46196acb93423b787b5f7a1fe46c117/contracts) `0xf985fdc1a51c6fbb0c58f0efa2849d39b46196acb93423b787b5f7a1fe46c117`
- [Testnet](https://suiscan.xyz/testnet/object/0x106dbacc9ef3c4d3dc987b04f3c9798976ae32899f1bd145ef944f065515f360/contracts) `0x106dbacc9ef3c4d3dc987b04f3c9798976ae32899f1bd145ef944f065515f360`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_verifier/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_verifier/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
