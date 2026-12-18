---
title: Escrow
description: Hand off an object after the recipient accepts it.
---

Call `new` to lock an item with `key + store` for another address. The recipient uses the recipient cap to accept or decline. Check the current state and nonce before each action.

Acceptance leaves the item in escrow. The sender uses the sender cap to complete an accepted handoff, or cancels an open escrow to recover the item. A later escrow for the same item has a new nonce. Discard stale recipient capabilities with `burn_recipient_cap`.

## Move reference

### `escrow::escrow`

| Call | Returns |
| --- | --- |
| `new<Item: key + store>(registry: &mut EscrowRegistry, item: Item, recipient: address, ctx: &mut TxContext)` | `()` |
| `receive_recipient_cap<Item: key + store>(parent: &mut UID, receiving: Receiving<EscrowRecipientCap<Item>>)` | `EscrowRecipientCap<Item>` |
| `receive_sender_cap<Item: key + store>(parent: &mut UID, receiving: Receiving<EscrowSenderCap<Item>>)` | `EscrowSenderCap<Item>` |
| `derive_address(registry: &EscrowRegistry, item_id: ID)` | `address` |
| `exists(registry: &EscrowRegistry, item_id: ID)` | `bool` |
| `borrow<Item: key + store>(registry: &EscrowRegistry, item_id: ID)` | `&Escrow<Item>` |
| `nonce<Item: key + store>(self: &Escrow<Item>)` | `u64` |
| `sender<Item: key + store>(self: &Escrow<Item>)` | `address` |
| `recipient<Item: key + store>(self: &Escrow<Item>)` | `address` |
| `state<Item: key + store>(self: &Escrow<Item>)` | `EscrowState` |
| `escrow_state_is_pending(state: &EscrowState)` | `bool` |
| `escrow_state_is_accepted(state: &EscrowState)` | `bool` |
| `escrow_state_is_declined(state: &EscrowState)` | `bool` |
| `accept<Item: key + store>(registry: &mut EscrowRegistry, recipient_cap: EscrowRecipientCap<Item>)` | `()` |
| `decline<Item: key + store>(registry: &mut EscrowRegistry, recipient_cap: EscrowRecipientCap<Item>)` | `()` |
| `complete<Item: key + store>(registry: &mut EscrowRegistry, sender_cap: EscrowSenderCap<Item>)` | `()` |
| `cancel<Item: key + store>(registry: &mut EscrowRegistry, sender_cap: EscrowSenderCap<Item>)` | `()` |
| `burn_recipient_cap<Item: key + store>(registry: &EscrowRegistry, recipient_cap: EscrowRecipientCap<Item>)` | `()` |

| Event | Fields |
| --- | --- |
| `EscrowCreatedEvent` | `escrow_id: ID, item_id: ID, item_type: TypeName, nonce: u64, sender: address, recipient: address, sender_cap_id: ID, recipient_cap_id: ID` |
| `EscrowAcceptedEvent` | `escrow_id: ID, item_id: ID, nonce: u64, sender: address, recipient: address` |
| `EscrowDeclinedEvent` | `escrow_id: ID, item_id: ID, nonce: u64, sender: address, recipient: address` |
| `EscrowCompletedEvent` | `escrow_id: ID, item_id: ID, nonce: u64, sender: address, recipient: address` |
| `EscrowCancelledEvent` | `escrow_id: ID, item_id: ID, nonce: u64, sender: address, recipient: address, state: EscrowState` |
| `EscrowRecipientCapBurnedEvent` | `escrow_id: ID, item_id: ID, nonce: u64, recipient_cap_id: ID` |

**Abort codes**

`0` ESelfTransfer · `1` EStaleCap · `2` EWrongState · `3` EEscrowPending

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x1adb27ef90d6c4f9e1dd9ee8c4e2b24f907ec30927f136f1b46b034474f37d0b/contracts) `0x1adb27ef90d6c4f9e1dd9ee8c4e2b24f907ec30927f136f1b46b034474f37d0b`
- [Testnet](https://suiscan.xyz/testnet/object/0xdd619168a4e382d5103bc093c8714129beccb7b17958d5b783600aabd7511586/contracts) `0xdd619168a4e382d5103bc093c8714129beccb7b17958d5b783600aabd7511586`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/escrow/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/escrow/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
