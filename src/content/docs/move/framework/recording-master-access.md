---
title: Recording Master Access
description: Give an enclave access to a specific master under explicit terms.
---

The recording administrator grants access for one enclave type and master blob ID. Use at most 64 bytes of terms. For a preview, use the [transcoder](/move/framework/audio-transcoder/) to encode the sample range.

## Approve decryption

Encode the recording address followed by the master blob ID as a BCS `u256`. Extra bytes invalidate the identity. `seal_approve` requires the matching recording cap. `seal_approve_enclave` checks the terms, policy version, registered key version, and sender derived from the enclave key.

Approval alone leaves the grant in place. `consume` takes the grant for result verification. Use `revoke` to withdraw it. After a policy version change, issue a new grant for the new image.

## Consume a grant

```move
public fun consume<Enclave>(
    recording: &mut Recording,
    cap: &RecordingAdminCap,
    master_blob_id: u256,
): RecordingMasterGrant {
    let recording_id = object::id(recording);
    let key = RecordingMasterGrantKey<Enclave>(master_blob_id);
    let uid = recording.uid_mut(cap);
    assert!(df::exists(uid, key), EGrantNotFound);
    let grant = df::remove(uid, key);
    emit(RecordingMasterGrantConsumedEvent<Enclave> { recording_id, master_blob_id });
    grant
}
```

## Move reference

### `recording_master_access::recording_master_access`

| Call | Returns |
| --- | --- |
| `has_grant<Enclave>(recording: &Recording, master_blob_id: u256)` | `bool` |
| `grant_terms<Enclave>(recording: &Recording, master_blob_id: u256)` | `&vector<u8>` |
| `grant_policy_version<Enclave>(recording: &Recording, master_blob_id: u256)` | `u64` |
| `terms(grant: &RecordingMasterGrant)` | `&vector<u8>` |
| `policy_version(grant: &RecordingMasterGrant)` | `u64` |
| `max_terms_length()` | `u64` |
| `grant<Enclave: drop>(recording: &mut Recording, cap: &RecordingAdminCap, policy: &EnclavePolicy<Enclave>, master_blob_id: u256, terms: vector<u8>)` | `()` |
| `revoke<Enclave>(recording: &mut Recording, cap: &RecordingAdminCap, master_blob_id: u256)` | `()` |
| `consume<Enclave>(recording: &mut Recording, cap: &RecordingAdminCap, master_blob_id: u256)` | `RecordingMasterGrant` |
| `entry seal_approve(id: vector<u8>, recording: &Recording, cap: &RecordingAdminCap)` | `()` |
| `entry seal_approve_enclave<Enclave: drop>(id: vector<u8>, recording: &Recording, policy: &EnclavePolicy<Enclave>, pk: vector<u8>, terms: vector<u8>, ctx: &TxContext)` | `()` |

| Event | Fields |
| --- | --- |
| `RecordingMasterGrantedEvent<phantom Enclave>` | `recording_id: ID, master_blob_id: u256, policy_id: ID, policy_version: u64, terms: vector<u8>` |
| `RecordingMasterGrantRevokedEvent<phantom Enclave>` | `recording_id: ID, master_blob_id: u256` |
| `RecordingMasterGrantConsumedEvent<phantom Enclave>` | `recording_id: ID, master_blob_id: u256` |

**Abort codes**

`0` EWrongRecording · `1` EInvalidIdentity · `2` EMasterNotFound · `3` ETermsTooLong · `4` EGrantNotFound · `5` ETermsMismatch · `6` EImageChanged · `7` EEnclaveNotCurrent · `8` EWrongSender · `9` EUnauthorized

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xbe6424b6e6c8426bbaa8cdff96d208f476aad300b9cec29bf7118033803b71ae/contracts) `0xbe6424b6e6c8426bbaa8cdff96d208f476aad300b9cec29bf7118033803b71ae`
- [Testnet](https://suiscan.xyz/testnet/object/0x192a6e2f8cd7fbd40bedd4e0101fb371e5824a3fd9df6bb34281047b80f447b0/contracts) `0x192a6e2f8cd7fbd40bedd4e0101fb371e5824a3fd9df6bb34281047b80f447b0`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_master_access/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_master_access/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
