---
title: Release Description
description: Store a release's description as one verbatim, bounded string.
---

`release_description` stores a release's descriptive text, such as liner-note copy on a storefront page. The release admin writes it.

## One Paragraph per Release

The admin of *The Bodyguard* soundtrack can set and later change an album paragraph without touching the [Release](/move/music-protocol/release/)'s fixed track list. Like a [title](/move/framework/release-title/), it is presentation, so it is an extension.

The description is one `String` under the `ReleaseDescriptionKey()` dynamic field, with no wrapper struct. It is stored as supplied: whitespace, line breaks, case, and multi-byte UTF-8 are not normalized.

## Setting the Description

`set_description` takes the release's `ReleaseAdminCap`, which `release::new` returns to whoever creates the release:

```move
public fun set_description(release: &mut Release, cap: &ReleaseAdminCap, description: String) {
    assert!(!description.is_empty(), EEmptyDescription);
    assert!(description.length() <= MAX_DESCRIPTION_LENGTH, EDescriptionTooLong);
    let release_id = object::id(release);
    let uid = release.uid_mut(cap);
    if (df::exists(uid, ReleaseDescriptionKey())) {
        let stored: &mut String = df::borrow_mut(uid, ReleaseDescriptionKey());
        if (*stored == description) return;
        *stored = description;
    } else {
        df::add(uid, ReleaseDescriptionKey(), description);
    };
    emit(ReleaseDescriptionSetEvent { release_id, description });
}
```

`MAX_DESCRIPTION_LENGTH` is 8,192 bytes (roughly 1,300 English words), counted in bytes, not characters; a description must also be non-empty. Both checks run before the cap check. `uid_mut` gates the write. Setting the stored description writes and emits nothing. The set event carries the full text, so an indexer never reads the field.

To describe a release from its first version, call `set_description` in the same programmable transaction as `release::new`, before `release::share`, then transfer the cap.

The description is the admin's statement. Nothing checks it. A recording's [release authorization](/move/framework/release-license/) approves the release and its revenue splits, not its description.

`clear_description(release, cap)` removes the text and emits `ReleaseDescriptionClearedEvent`. Reads are permissionless: `has_description(release)` and `description(release)`, which aborts when there is none.

## Failure Cases

| Situation | Result |
| --- | --- |
| An empty description | `set_description` aborts with `EEmptyDescription` (1), even with a wrong cap. |
| A description over 8,192 bytes | `set_description` aborts with `EDescriptionTooLong` (2), even with a wrong cap. |
| A cap for another release | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |
| Reading a release with no description | `description` aborts with `ENoDescription` (0). |
| Setting the description already stored, or clearing when absent | No write and no event. |

## Events

| Event | Fields |
| --- | --- |
| `ReleaseDescriptionSetEvent` | `release_id`, `description` (the full text) |
| `ReleaseDescriptionClearedEvent` | `release_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x180a247a200575ca650afdd8f507f48f729ffbcf19b5aedbd99ba645edb57e0d/contracts) `0x180a247a200575ca650afdd8f507f48f729ffbcf19b5aedbd99ba645edb57e0d`
- [Testnet](https://suiscan.xyz/testnet/object/0x6c01c01f034c357002c62609e03b63972076c1212deb3ccd59fa3e840857944c/contracts) `0x6c01c01f034c357002c62609e03b63972076c1212deb3ccd59fa3e840857944c`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_description/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_description/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
