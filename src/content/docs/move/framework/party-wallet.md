---
title: Party Wallet
description: Collect assets sent to a Party address with its admin cap.
---

`party_wallet` collects what others sent to a Party's address, using the `PartyAdminCap`, and returns it to the caller. It is an [Action](/move/framework/#actions-and-plugins): it takes the raw capability, stores no data, and composes with other calls.

## A Party's Two Inboxes

A [Party](/move/party-protocol/) is a shared object whose ID is also an address that can receive assets. If Whitney Houston's Party is the recipient of a [royalty grant](/move/framework/royalty-grant/), the grant sends it a `RoyaltyGrantRecipientCap` as an object and every sweep sends royalties as accumulator funds. Neither is usable where it lands. The `PartyAdminCap` holder takes both out:

- **Objects** sent with `transfer::public_transfer`, including `Coin<T>` objects, are received by ticket with `receive` or `receive_balance`.
- **Funds** sent with `balance::send_funds` accumulate at the address and are withdrawn by value with `redeem_balance`.

```move
public fun inbox_address(party: &Party): address {
    object::id(party).to_address()
}
```

Only `key + store` objects can be received. An object without `store` sent to a Party's address is unrecoverable through this package.

## Receiving Objects

```move
public fun receive<Item: key + store>(
    party: &mut Party,
    cap: &PartyAdminCap,
    object_to_receive: Receiving<Item>,
): Item {
    let party_id = object::id(party);
    let received = transfer::public_receive(party.uid_mut(cap), object_to_receive);
    emit(PartyObjectReceivedEvent<Item> { party_id, object_id: object::id(&received) });
    received
}
```

Every operation follows this pattern:

- Authorization is the core `uid_mut(cap)`, which aborts unless the cap belongs to this Party. `party_wallet` adds no check.
- The asset is returned, not transferred. The transaction decides where it goes.
- The `Receiving<Item>` ticket names one object currently owned by the Party's address, at its current version.

## Receiving Coins and Redeeming Funds

`receive_balance` receives any number of `Coin<Currency>` objects and merges them into one `Balance<Currency>`. `redeem_balance` withdraws `value` from the funds accumulated at the Party's address:

```move
public fun receive_balance<Currency>(
    party: &mut Party,
    cap: &PartyAdminCap,
    coins: vector<Receiving<Coin<Currency>>>,
): Balance<Currency> {
    assert!(!coins.is_empty(), EEmptyCoins);
    let party_id = object::id(party);
    let count = coins.length();
    let balance = hikida::receive_coins_as_balance(party.uid_mut(cap), coins);
    emit(PartyCoinsReceivedEvent<Currency> { party_id, value: balance.value(), coins: count });
    balance
}

public fun redeem_balance<Currency>(
    party: &mut Party,
    cap: &PartyAdminCap,
    value: u64,
): Balance<Currency> {
    let party_id = object::id(party);
    let uid = party.uid_mut(cap);
    assert!(value > 0, EZeroValue);
    let balance = hikida::redeem_balance<Currency>(uid, value);
    emit(PartyFundsRedeemedEvent<Currency> { party_id, value: balance.value() });
    balance
}
```

Both return a `Balance<Currency>`. Convert it with `coin::from_balance` or pass it to a call that takes a balance. Zero-value coins are accepted and counted. Mechanics come from [`hikida`](https://github.com/unconfirmedlabs/hikida/tree/e245b09f5cee183500c1878d8b34d7bf1b85e20d).

Over-redeeming fails in Sui's accumulator on a network. The Move unit-test VM does not enforce the limit. The [`e2e` localnet test](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_wallet/e2e) checks it on a real validator: fund a Party with 500 MIST, confirm redeeming 501 fails with no event or asset, then redeem exactly 500.

A redemption also produces the accumulator's own withdrawal effect. If you index that effect and `PartyFundsRedeemedEvent`, do not count one redemption twice.

## Composing in One Transaction

Each operation returns its asset, so combine it with other calls in one programmable transaction. The cap can be held by a wallet, a Party, or any object that can hold it; the transaction only needs a reference to it.

Before the transaction ends, send the balance through `coin::from_balance` and a transfer, or into another package's call.

The package has no recipient parameters, internal transfers, coin-returning wrappers, batch helpers, or `entry` functions. The caller's transaction decides.

## Why There Is No Wallet Plugin

A plugin uses a capability and calls an Action without the admin present, which suits operations whose result goes somewhere fixed. Every `party_wallet` operation returns an object or `Balance` to the caller, so a permissionless plugin would hand the Party's assets to any caller. The repository has no Party wallet plugin. `party_wallet` defines no witnesses or installation records.

## Never Send the PartyAdminCap to Its Own Party

Each Party has exactly one `PartyAdminCap`, derived at creation, and receiving anything from the Party's address requires it. Sent to the Party's own address, the cap is locked there permanently (receiving it back requires itself) and the Party can never be administered again.

Before transferring a `PartyAdminCap`, or an object holding one, check that the recipient is not `inbox_address` of the Party it controls.

## Failure Cases

| Situation | Result |
| --- | --- |
| A `PartyAdminCap` for another Party | Every operation aborts in `miso_party::party` with `EUnauthorized` (0). |
| `receive_balance` with an empty vector | Aborts with `EEmptyCoins` (0), before the cap is checked. |
| `redeem_balance` with a `value` of 0 | Aborts with `EZeroValue` (1), after the cap is checked. |
| A receiving ticket for an object not owned by the Party's address, or at a stale version | Fails in Sui's native receive; no package abort code. |
| Redeeming more than the Party's address holds | Fails in Sui's accumulator on a network. |
| An object without `store` sent to the Party's address | Cannot be received through this package. |

## Events

| Event | Fields |
| --- | --- |
| `PartyObjectReceivedEvent<Item>` | `party_id`, `object_id` |
| `PartyCoinsReceivedEvent<Currency>` | `party_id`, `value` (the merged total), `coins` (the number of coins received) |
| `PartyFundsRedeemedEvent<Currency>` | `party_id`, `value` |

Events carry no coin IDs. The transaction's inputs and effects record them.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x7f45151578c94289a4c24aa0047ce29bfc491306a1649c8f903eb4509e88f4a5/contracts) `0x7f45151578c94289a4c24aa0047ce29bfc491306a1649c8f903eb4509e88f4a5`
- [Testnet](https://suiscan.xyz/testnet/object/0x61a120aeb7f93168b2a029ee720813d0b526d0c47b54e37d5071de5b3d3bf8dc/contracts) `0x61a120aeb7f93168b2a029ee720813d0b526d0c47b54e37d5071de5b3d3bf8dc`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_wallet/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_wallet/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
