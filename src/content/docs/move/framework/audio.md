---
title: Audio
description: Read verified audio metadata and locate its Walrus blob.
---

An `Audio` value carries a format, a channel layout, and a `WalrusBlob`. The verifier’s witness type identifies who constructed the value. The value has no independent object ID.

Use [Audio Verifier](/move/framework/audio-verifier/) for verified PCM. Store its result on a [recording master](/move/framework/recording-master/). To read it, use the same verifier, format, and layout types as the writer. Check the blob’s confidentiality metadata before attempting playback.

## Move reference

### `audio::audio`

| Call | Returns |
| --- | --- |
| `new<AudioVerifier: drop, Format: store + drop, Layout: store + drop>(_: AudioVerifier, format: Format, layout: Layout, data: WalrusBlob)` | `Audio<AudioVerifier, Format, Layout>` |
| `format<AudioVerifier, Format: store + drop, Layout: store + drop>(self: &Audio<AudioVerifier, Format, Layout>)` | `&Format` |
| `layout<AudioVerifier, Format: store + drop, Layout: store + drop>(self: &Audio<AudioVerifier, Format, Layout>)` | `&Layout` |
| `data<AudioVerifier, Format: store + drop, Layout: store + drop>(self: &Audio<AudioVerifier, Format, Layout>)` | `&WalrusBlob` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xf34d635f288518f6bead6ad9bfea7a484dc2556eb256ad2933fb553883df8e59/contracts) `0xf34d635f288518f6bead6ad9bfea7a484dc2556eb256ad2933fb553883df8e59`
- [Testnet](https://suiscan.xyz/testnet/object/0x694acc19ab24b05049cc421023ce9dc9a342600f8550a781f2e718238447c84a/contracts) `0x694acc19ab24b05049cc421023ce9dc9a342600f8550a781f2e718238447c84a`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/audio/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
