---
title: Enclave
description: Register an attested signing key under an application’s image policy.
---

One shared `EnclavePolicy<App>` specifies the trusted AWS Nitro image for an application. Audio verification and transcoding use separate policies. Keep the matching admin capability with the policy operator.

## Register a key

Compare PCR0, PCR1, and PCR2 with the expected 48-byte measurements before trusting an image. Call `register` with a Nitro attestation document for a 32-byte Ed25519 key. The document can be at most 600,000 ms old or 60,000 ms ahead of the chain clock. Retry with a fresh document if it falls outside that window.

Use `verify_signature` with the application’s intent and typed payload. Check the policy version as well as the key’s registration when diagnosing a rejected signature.

## Rotate the image

The admin updates the measurements with `set_pcrs`. After the policy version changes, register keys against the current version and remove stale entries with `remove_stale`. Revoke a compromised key with `revoke`. A revoked key cannot register again. A [master access grant](/move/framework/recording-master-access/) pinned to the previous image needs a new approval.

## Initialize the image policy

```move
public fun new<App: drop>(
    otw: App,
    ctx: &mut TxContext,
): (EnclavePolicy<App>, EnclavePolicyAdminCap<App>) {
    assert!(is_one_time_witness(&otw), ENotOneTimeWitness);
    create(ctx)
}
```

## Move reference

### `enclave::enclave`

| Call | Returns |
| --- | --- |
| `new<App: drop>(otw: App, ctx: &mut TxContext): (EnclavePolicy<App>, EnclavePolicyAdminCap<App>)` | `()` |
| `share<App: drop>(self: EnclavePolicy<App>)` | `()` |
| `register<App: drop>(self: &mut EnclavePolicy<App>, document: NitroAttestationDocument)` | `()` |
| `remove_stale<App: drop>(self: &mut EnclavePolicy<App>, pk: vector<u8>)` | `()` |
| `verify_signature<App: drop, Payload: drop>(self: &EnclavePolicy<App>, pk: vector<u8>, intent: u8, timestamp_ms: u64, payload: Payload, signature: &vector<u8>)` | `()` |
| `create_intent_message<Payload: drop>(intent: u8, timestamp_ms: u64, payload: Payload)` | `IntentMessage<Payload>` |
| `version<App: drop>(self: &EnclavePolicy<App>)` | `u64` |
| `pcr0<App: drop>(self: &EnclavePolicy<App>)` | `&vector<u8>` |
| `pcr1<App: drop>(self: &EnclavePolicy<App>)` | `&vector<u8>` |
| `pcr2<App: drop>(self: &EnclavePolicy<App>)` | `&vector<u8>` |
| `is_registered<App: drop>(self: &EnclavePolicy<App>, pk: vector<u8>)` | `bool` |
| `is_revoked<App: drop>(self: &EnclavePolicy<App>, pk: vector<u8>)` | `bool` |
| `registered_version<App: drop>(self: &EnclavePolicy<App>, pk: vector<u8>)` | `u64` |
| `derive_admin_cap_address<App: drop>(self: &EnclavePolicy<App>)` | `address` |
| `set_pcrs<App: drop>(self: &mut EnclavePolicy<App>, cap: &EnclavePolicyAdminCap<App>, pcr0: vector<u8>, pcr1: vector<u8>, pcr2: vector<u8>)` | `()` |
| `revoke<App: drop>(self: &mut EnclavePolicy<App>, cap: &EnclavePolicyAdminCap<App>, pk: vector<u8>)` | `()` |

| Event | Fields |
| --- | --- |
| `EnclavePolicyCreatedEvent<phantom App>` | `policy_id: ID` |
| `EnclavePolicyPcrsSetEvent<phantom App>` | `policy_id: ID, version: u64, pcr0: vector<u8>, pcr1: vector<u8>, pcr2: vector<u8>` |
| `EnclaveRegisteredEvent<phantom App>` | `policy_id: ID, pk: vector<u8>, version: u64` |
| `EnclaveStaleRemovedEvent<phantom App>` | `policy_id: ID, pk: vector<u8>, version: u64` |
| `EnclaveRevokedEvent<phantom App>` | `policy_id: ID, pk: vector<u8>` |

**Abort codes**

`0` ENotOneTimeWitness · `1` EUnauthorized · `2` EInvalidPcrLength · `3` EDebugPcrs · `4` ESamePcrs · `5` EInvalidPcrs · `6` EMissingPcr · `7` EMissingPublicKey · `8` EInvalidPublicKeyLength · `9` EEnclaveAlreadyRegistered · `10` EEnclaveNotRegistered · `11` EStaleEnclave · `12` ENotStale · `13` EInvalidSignature · `14` EStaleAttestation · `15` EEnclaveRevoked · `16` EEnclaveAlreadyRevoked

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x293444b56abd61d02f54945ed53183cf4a47c60725912137ff79ae1a2c3521e4/contracts) `0x293444b56abd61d02f54945ed53183cf4a47c60725912137ff79ae1a2c3521e4`
- [Testnet](https://suiscan.xyz/testnet/object/0x5e8908d576c3df487e6de59a4d3782c76aa49371ba0fef2dfe0f8bc884384a22/contracts) `0x5e8908d576c3df487e6de59a4d3782c76aa49371ba0fef2dfe0f8bc884384a22`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/enclave/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/enclave/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [Apache-2.0](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/enclave/LICENSE.md)
