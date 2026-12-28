---
title: Record Sale Allowance
description: Use a funder’s Sui allowance to buy a Record for another address.
---

A funder can authorize a separate spender to pay for [Record Sale](/move/framework/record-sale/) purchases. The spender selects the pressing and recipient. Apply any merchant allowlist and payment checks in your service before signing.

## Issue and spend

1. The funder proposes an app-bound allowance for `Balance<Currency>` and this package’s `witness::Witness`. Set spending limits and an expiry. Call `issue` in the same transaction and retain the funder’s allowance cap.
2. The authorized spender creates a withdrawal for the exact sale price, then calls `purchase`. Include a public reference of up to 32 bytes. Keep personal and payment data out of that reference.
3. The function spends through the app permit, buys the Record and transfers it to `recipient`. Match `RecordPurchasedEvent` to the order. A reference identifies an order but does not make the transaction idempotent.

A successful card payment can precede a sold-out on-chain attempt. Reconcile the digest before retrying or refunding. The Move package handles the Record purchase only.

## Move reference

### `record_sale_allowance::record_sale_allowance`

| Call | Returns |
| --- | --- |
| `issue<Currency>(proposal: AllowanceProposal<Balance<Currency>>, ctx: &mut TxContext)` | `()` |
| `purchase<Currency>(allowance: &mut Allowance<Balance<Currency>>, pressing: &mut Pressing, release: &Release, license: &ReleaseLicense, withdrawal: AllowanceWithdrawal<Balance<Currency>>, recipient: address, reference: vector<u8>, ctx: &mut TxContext)` | `()` |

| Event | Fields |
| --- | --- |
| `RecordPurchasedEvent<phantom Currency>` | `allowance_id: ID, record_id: ID, pressing_id: ID, recipient: address, price: u64, reference: vector<u8>` |

**Abort codes**

`0` EReferenceTooLong

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xbadc9f5591fa91dc64ea2b882f9a7f8791c86eb3f9bbdcc88b184278011f7780/contracts) `0xbadc9f5591fa91dc64ea2b882f9a7f8791c86eb3f9bbdcc88b184278011f7780`
- [Testnet](https://suiscan.xyz/testnet/object/0xd910cc86ad7d3fa3332a6468a67ab1e36b711062650b0137d06203bfdb395c8d/contracts) `0xd910cc86ad7d3fa3332a6468a67ab1e36b711062650b0137d06203bfdb395c8d`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/record_sale_allowance/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/record_sale_allowance/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
