---
title: Composition
description: Register a written work once and refer to it from multiple recordings.
---

A composition identifies the underlying music and lyrics. A studio recording and a live version can both point to the same composition.

For example, Dolly Parton and Whitney Houston recorded different performances of “I Will Always Love You.” A catalog can use one composition ID for the song and separate IDs for the masters.

```move
public struct Composition has key {
    id: UID,
}
```

## Create the work

```move
public fun new(ctx: &mut TxContext): (Composition, CompositionAdminCap) {
    let (composition, cap) = new_internal!(object::new(ctx));
    emit(CompositionCreatedEvent {
        composition_id: object::id(&composition),
        composition_admin_cap_id: object::id(&cap),
    });
    (composition, cap)
}
```

Keep the `CompositionAdminCap`. Add a [title](/move/framework/composition-title/), [credits](/move/framework/composition-credits/) or [lyrics](/move/framework/composition-lyrics/) before or after calling `composition::share`. Each write checks the cap’s composition ID. A mismatch aborts with `EUnauthorized` (0).

```move
public fun uid_mut(self: &mut Composition, cap: &CompositionAdminCap): &mut UID {
    assert!(cap.composition_id == object::id(self), EUnauthorized);
    &mut self.id
}
```

## Composition shares

The constructor returns only the work and its cap. When you need a split, call [Composition Share](/move/framework/composition-share/) once. Identify shares by their issuance ID. Credit roles and capability ownership don’t set a writer’s percentage.

Register stakes with a [royalty pool](/move/framework/royalty-pool/) to receive payouts. For a master to contribute revenue to this work, arrange a [recording revenue share](/move/framework/recording-revenue-share/).

## Verify creation

Read the creation event from the successful transaction. Save the object and cap IDs separately.

```move
public struct CompositionCreatedEvent has copy, drop {
    composition_id: ID,
    composition_admin_cap_id: ID,
}
```

## Source

[Move module](https://github.com/misofm/music-protocol/blob/824594399a0c0f7de15e96800bbcbbb3427be6d2/sources/composition.move) · [Tests](https://github.com/misofm/music-protocol/tree/824594399a0c0f7de15e96800bbcbbb3427be6d2/tests) · [Package IDs](/move/music-protocol/integrating/#check-package-ids)

Excerpts from `misofm/music-protocol` at `824594399a0c0f7de15e96800bbcbbb3427be6d2`. © Miso Labs, Inc. [Apache-2.0](https://github.com/misofm/music-protocol/blob/824594399a0c0f7de15e96800bbcbbb3427be6d2/LICENSE).
