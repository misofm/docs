---
title: Audio Channel Layout
description: Describe the speaker assigned to each channel of a master.
---

Pass speaker codes to `new` in the same order as the PCM channels. Use 1–255 entries. Codes 0–17 each identify a distinct speaker and can appear only once. Use 255 for an unassigned channel. You can repeat 255.

Read `speakers` to reconstruct the order. [Audio Verifier](/move/framework/audio-verifier/) checks that this list has exactly as many entries as the audio has channels.

## Move reference

### `audio_channel_layout::audio_channel_layout`

| Call | Returns |
| --- | --- |
| `new(speakers: vector<u8>)` | `ChannelLayout` |
| `speakers(self: &ChannelLayout)` | `&vector<u8>` |

**Abort codes**

`0` EInvalidLength · `1` EInvalidSpeaker · `2` EDuplicateSpeaker

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xe0bf7fc9ea528a0d78965b3427e6ce9dbb742e2b74a4fe757e334259c126822a/contracts) `0xe0bf7fc9ea528a0d78965b3427e6ce9dbb742e2b74a4fe757e334259c126822a`
- [Testnet](https://suiscan.xyz/testnet/object/0x0d094b9d14b04e48d0548a5d898eee9638c25a489e48dbfc534ca11f077682db/contracts) `0x0d094b9d14b04e48d0548a5d898eee9638c25a489e48dbfc534ca11f077682db`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_channel_layout/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_channel_layout/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
