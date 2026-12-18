---
title: Record Delivery
description: Give a numbered Record directly to a recipient without collecting payment.
---

Use delivery for a gift or a replacement copy. The recipient needs no separate claim transaction. The new copy consumes the same finite supply as a sale.

## Deliver one copy

1. Check the release license is fully authorized and the pressing has space. Confirm the recipient address and network.
2. With the `PressingAdminCap`, authorize `record_delivery::delivery::Witness` on that pressing.
3. Call `delivery::deliver` with the matching cap, license and recipient. The function issues a Record, emits `RecordDeliveredEvent` and transfers the copy. It returns no asset to the caller.
4. Save the transaction digest and match the event’s `record_id`, `pressing_id` and `recipient` against the delivery list.

The method has no payment, old-record lookup or duplicate-recipient guard. A repeat call can deliver a second copy. Reconcile successful transactions before resuming a batch. Revoke the method after a one-time run if further deliveries should stop.

## Verify the pressing cap and deliver

```move
public fun deliver(
    pressing: &mut Pressing,
    cap: &PressingAdminCap,
    license: &ReleaseLicense,
    recipient: address,
) {
    let pressing_id = object::id(pressing);
    assert!(cap.pressing_admin_cap_pressing_id() == pressing_id, EWrongPressingCap);
    let minted = record::new(pressing, license, Witness());
    emit(RecordDeliveredEvent { pressing_id, record_id: object::id(&minted), recipient });
    transfer::public_transfer(minted, recipient);
}
```

## Move reference

### `record_delivery::delivery`

| Call | Returns |
| --- | --- |
| `deliver(pressing: &mut Pressing, cap: &PressingAdminCap, license: &ReleaseLicense, recipient: address)` | `()` |

| Event | Fields |
| --- | --- |
| `RecordDeliveredEvent` | `pressing_id: ID, record_id: ID, recipient: address` |

**Abort codes**

`0` EWrongPressingCap

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xe4141d095bebcb6b6c6ae4599631e03013c129500cfe75fbe4855ab7ce19f6cb/contracts) `0xe4141d095bebcb6b6c6ae4599631e03013c129500cfe75fbe4855ab7ce19f6cb`
- [Testnet](https://suiscan.xyz/testnet/object/0xdeaa8d7c50d89aec1a43e305b26137e3b5808a76f7cb2cea7982f28eae204740/contracts) `0xdeaa8d7c50d89aec1a43e305b26137e3b5808a76f7cb2cea7982f28eae204740`

[Check network compatibility](/move/framework/#compatibility-and-deployments)

The source revision below is local. Use the network links above to inspect the published modules.

Contract excerpts and API definitions from `misofm/framework` at `68c23bbba380b372d2a7088d5ef59fe90fd472f2`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
