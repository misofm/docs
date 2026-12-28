---
title: Record Sale
description: Sell copies of a Pressing at one price in one currency.
---

The pressing admin calls `sale::authorize<Currency>` with the price in base units and a start timestamp in milliseconds. This stores the sale on the pressing and enables its issuance method. One pressing can have only one sale.

## Set a price

For a currency with six decimals, a price of 20 units is `20_000_000` base units. The contract accepts a zero price. A buyer must still supply the exact balance and meet every issuance check.

Use `update` to change price or start time **before the existing start time**. Currency stays fixed. At or after the start, updates abort with `EStarted`. To pause issuance, revoke the sale witness through the [Pressing](/move/framework/record/). Reauthorize that type to resume the stored sale. Calling `sale::authorize` again would try to create another sale.

## Buy a Record

1. Check `has_sale`, `is_currency`, `price`, `is_started`, remaining supply, and [license approval](/move/framework/release-license/).
2. Call `purchase` with the pressing, release, license and exact `Balance<Currency>`. Split off any excess first. The function has no tip argument.
3. Transfer or store the returned Record in the same transaction. On success the payment follows the license’s splits. Read `RecordSoldEvent` and `RecordCreatedEvent` from the same transaction.

A quote doesn’t reserve supply. If the last copy sells first, the purchase aborts. Verify the transaction outcome before trying again.

## Authorize the sale

```move
public fun authorize<Currency>(
    pressing: &mut Pressing,
    cap: &PressingAdminCap,
    price: u64,
    starts_at_ms: u64,
) {
    pressing.authorize_issuance<Witness>(cap);
    let uid = pressing.uid_mut(cap);
    assert!(!df::exists(uid, RecordSaleKey()), ESaleExists);
    df::add(uid, RecordSaleKey(), RecordSale<Currency> { price, starts_at_ms });
    emit(SaleAuthorizedEvent<Currency> { pressing_id: uid.to_inner(), price, starts_at_ms });
}
```

## Move reference

### `record_sale::sale`

| Call | Returns |
| --- | --- |
| `purchase<Currency>(pressing: &mut Pressing, release: &Release, license: &ReleaseLicense, payment: Balance<Currency>)` | `Record` |
| `has_sale(pressing: &Pressing)` | `bool` |
| `is_currency<Currency>(pressing: &Pressing)` | `bool` |
| `price<Currency>(pressing: &Pressing)` | `u64` |
| `starts_at_ms<Currency>(pressing: &Pressing)` | `u64` |
| `is_started<Currency>(pressing: &Pressing)` | `bool` |
| `authorize<Currency>(pressing: &mut Pressing, cap: &PressingAdminCap, price: u64, starts_at_ms: u64)` | `()` |
| `update<Currency>(pressing: &mut Pressing, cap: &PressingAdminCap, price: u64, starts_at_ms: u64)` | `()` |

| Event | Fields |
| --- | --- |
| `SaleAuthorizedEvent<phantom Currency>` | `pressing_id: ID, price: u64, starts_at_ms: u64` |
| `SaleUpdatedEvent<phantom Currency>` | `pressing_id: ID, price: u64, starts_at_ms: u64` |
| `RecordSoldEvent<phantom Currency>` | `record_id: ID, pressing_id: ID, price: u64` |

**Abort codes**

`0` EWrongRelease · `1` EWrongPayment · `4` ENoSale · `5` ESaleExists · `6` EWrongCurrency · `7` ENotStarted · `8` EStarted

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x085ffe7aa7a79fe52446a25cf7d6ad6b0c6a0b4c46b81f895513dfb545a887ee/contracts) `0x085ffe7aa7a79fe52446a25cf7d6ad6b0c6a0b4c46b81f895513dfb545a887ee`
- [Testnet](https://suiscan.xyz/testnet/object/0x281794f439f8d6c4a55561f37e752d0a131d62924c66774cc2e45f761862f94b/contracts) `0x281794f439f8d6c4a55561f37e752d0a131d62924c66774cc2e45f761862f94b`

[Check network compatibility](/move/framework/#compatibility-and-deployments)

The source revision below is local. Use the network links above to inspect the published modules.

Contract excerpts and API definitions from `misofm/framework` at `68c23bbba380b372d2a7088d5ef59fe90fd472f2`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
