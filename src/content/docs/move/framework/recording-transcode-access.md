---
title: Recording Transcode Access
description: Authorize decryption of the current stream for an administrator or listener.
---

Construct the Seal identity from the recording address, master blob ID and quilt blob ID in that order. Encode both IDs as BCS `u256` values. Reject trailing bytes. Use the stored transcoder type.

- **Administrator.** Call `seal_approve_owner` with the matching `RecordingAdminCap`.
- **Listener.** Call `seal_approve_record` with your [Record Access](/move/framework/record-access/) claim for this epoch. Its release must have authorization for this recording.

If the quilt changed, read the [current transcode](/move/framework/recording-transcode/) and rebuild the identity. If the epoch changed, renew the claim.

## Check administrator access

```move
entry fun seal_approve_owner<Transcoder>(
    id: vector<u8>,
    recording: &Recording,
    cap: &RecordingAdminCap,
) {
    assert!(cap.recording_id() == object::id(recording), EUnauthorized);
    assert_identity<Transcoder>(id, recording);
}
```

## Move reference

### `recording_transcode_access::recording_transcode_access`

| Call | Returns |
| --- | --- |
| `entry seal_approve_owner<Transcoder>(id: vector<u8>, recording: &Recording, cap: &RecordingAdminCap)` | `()` |
| `entry seal_approve_record<Transcoder>(id: vector<u8>, recording: &Recording, access: &RecordAccess, ctx: &TxContext)` | `()` |

**Abort codes**

`0` EWrongRecording · `1` EInvalidIdentity · `2` ETranscodeNotFound · `3` EStaleQuilt · `4` ENotOwner · `5` EReleaseNotAuthorized · `6` EUnauthorized · `7` EAccessExpired

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x03955e9cca514be59a54ac6e82967ec82c18c43e29d0b21fa1416f23b4a55ed9/contracts) `0x03955e9cca514be59a54ac6e82967ec82c18c43e29d0b21fa1416f23b4a55ed9`
- [Testnet](https://suiscan.xyz/testnet/object/0xc4cd2711eae7be36780d87e29dd3b85cbf0d674cf783e370b939e29e7c3839a4/contracts) `0xc4cd2711eae7be36780d87e29dd3b85cbf0d674cf783e370b939e29e7c3839a4`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_transcode_access/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_transcode_access/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
