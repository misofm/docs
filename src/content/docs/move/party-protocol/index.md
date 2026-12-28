---
title: Party Protocol
description: Identify an artist, band, label, or other participant by a stable Party ID.
---

A Party keeps the same ID when its name changes. One person can perform under a stage name and receive a songwriting credit under another name.

For example, the same Party can appear as a songwriter on a [composition](/move/framework/composition-credits/) and a primary artist on a [recording](/move/framework/recording-credits/). Display the credit’s name where the credit appears.

```move
public struct Party has key {
    id: UID,
}
```

## Administer a Party

The constructor returns a `Party` and its one derived `PartyAdminCap`. Call `party::share` to make the Party available to other transactions. Keep or transfer its capability separately.

```move
public fun new(ctx: &mut TxContext): (Party, PartyAdminCap) {
    let mut party = Party { id: object::new(ctx) };
    let cap = PartyAdminCap {
        id: claim(&mut party.id, PartyAdminCapKey()),
        party_id: object::id(&party),
    };
    emit(PartyCreatedEvent {
        party_id: object::id(&party),
        party_admin_cap_id: object::id(&cap),
    });
    (party, cap)
}
```

Every extension that writes through `uid_mut` needs the cap for this Party. A mismatched ID aborts with `EUnauthorized` (0).

```move
public fun uid_mut(self: &mut Party, cap: &PartyAdminCap): &mut UID {
    assert!(cap.party_id == object::id(self), EUnauthorized);
    &mut self.id
}
```

## Add a public identity

- Set a [name](/move/framework/party-name/) and [profile](/move/framework/party-profile/). A Party can have neither. Names can repeat.
- Attach [links](/move/framework/party-link/), [artwork](/move/framework/party-avatar/) and [genres](/move/framework/party-genre/).
- For a band, use [Party Group](/move/framework/party-group/). Both Parties must participate. Group membership alone grants no administrative authority.

An on-chain Party records an identity claim. Check who controls the cap before trusting instructions associated with a name. To look up the Parties you administer, try the [MCP quickstart](/mcp/quickstart/).

## Verify creation

Read the creation event from the successful transaction. Save the object and cap IDs separately.

```move
public struct PartyCreatedEvent has copy, drop {
    party_id: ID,
    party_admin_cap_id: ID,
}
```

## Source

[Move module](https://github.com/misofm/party-protocol/blob/12b628fec89fd72ec96f22f709aa123658fa35db/sources/party.move) · [Tests](https://github.com/misofm/party-protocol/tree/12b628fec89fd72ec96f22f709aa123658fa35db/tests) · [Package IDs](/move/music-protocol/integrating/#check-package-ids)

Excerpts from `misofm/party-protocol` at `12b628fec89fd72ec96f22f709aa123658fa35db`. © Miso Labs, Inc. [Apache-2.0](https://github.com/misofm/party-protocol/blob/12b628fec89fd72ec96f22f709aa123658fa35db/LICENSE).
