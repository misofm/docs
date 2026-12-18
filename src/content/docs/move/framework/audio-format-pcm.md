---
title: Audio Format Pcm
description: Validate the dimensions and digest of a PCM master.
---

Use `new` with a positive channel count, bit depth of 1–32, positive sample rate in Hz, and positive samples per channel. The digest must be 32 bytes. The constructor checks its length. Use a [verifier](/move/framework/audio-verifier/) to attest to the actual content.

`duration_ms` divides samples per channel × 1,000 by the sample rate using integer division. At 48,000 Hz, 96,000 samples per channel last 2,000 ms. The constructor rejects a sample count that overflows the multiplication.

## Move reference

### `audio_format_pcm::audio_format_pcm`

| Call | Returns |
| --- | --- |
| `new(channels: u8, bit_depth: u8, sample_rate_hz: u32, samples_per_channel: u64, digest: vector<u8>)` | `Pcm` |
| `channels(self: &Pcm)` | `u8` |
| `bit_depth(self: &Pcm)` | `u8` |
| `sample_rate_hz(self: &Pcm)` | `u32` |
| `samples_per_channel(self: &Pcm)` | `u64` |
| `digest(self: &Pcm)` | `&vector<u8>` |
| `duration_ms(self: &Pcm)` | `u64` |

**Abort codes**

`0` EZeroChannels · `1` EInvalidBitDepth · `2` EZeroSampleRate · `3` EZeroSamplesPerChannel · `4` EInvalidDuration · `5` EInvalidDigestLength

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x85a22ac13c6539d352a799350ab221cfa49c26767620af062a2e0c1b6e6b5c00/contracts) `0x85a22ac13c6539d352a799350ab221cfa49c26767620af062a2e0c1b6e6b5c00`
- [Testnet](https://suiscan.xyz/testnet/object/0x7fce4b87af175b954519897dfb1fcd9b046a46e9dc6485335df511261b96ca62/contracts) `0x7fce4b87af175b954519897dfb1fcd9b046a46e9dc6485335df511261b96ca62`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_format_pcm/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio_format_pcm/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
