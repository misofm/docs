---
title: Release Title
description: Store a release's title as one verbatim, bounded string.
---

`release_title` stores the title a release is known by. The release admin writes it; the core Release has no title.

## Why the Title Is an Extension

The release admin can update the title without changing the track list or release ID. To change the [track list](/move/music-protocol/release/#build-the-track-list), create a new release.

```move
public fun set_title(release: &mut Release, cap: &ReleaseAdminCap, title: String) {
    assert!(!title.is_empty(), EEmptyTitle);
    assert!(title.length() <= MAX_TITLE_LENGTH, ETitleTooLong);
    let release_id = object::id(release);
    let uid = release.uid_mut(cap);
    if (df::exists(uid, ReleaseTitleKey())) {
        let stored: &mut String = df::borrow_mut(uid, ReleaseTitleKey());
        if (*stored == title) return;
        *stored = title;
    } else {
        df::add(uid, ReleaseTitleKey(), title);
    };
    emit(ReleaseTitleSetEvent { release_id, title });
}
```

A title is non-empty and at most 300 bytes. `MAX_TITLE_LENGTH` counts bytes, so a multi-byte script holds fewer than 300 characters. Both checks run before the cap check, which `uid_mut` performs. Setting the stored title writes and emits nothing.

To title a release from its first version, call `set_title` in the same programmable transaction as `release::new`, before `release::share`, then transfer the cap.

Anyone can create a release from shared recordings, so a title is the creator's presentation, not approved by the recordings' admins. A recording's [release authorization](/move/framework/release-license/) approves the release and its revenue splits, not its title.

`clear_title(release, cap)` removes the title and emits `ReleaseTitleClearedEvent`. Reads are permissionless: `has_title(release)` and `title(release)`, which aborts when there is none.

## Failure Cases

| Situation | Result |
| --- | --- |
| An empty title | `set_title` aborts with `EEmptyTitle` (1), even with a wrong cap. |
| A title over 300 bytes | `set_title` aborts with `ETitleTooLong` (2), even with a wrong cap. |
| A cap for another release | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |
| Reading a release with no title | `title` aborts with `ENoTitle` (0). |
| Setting the title already stored, or clearing when absent | No write and no event. |

## Events

| Event | Fields |
| --- | --- |
| `ReleaseTitleSetEvent` | `release_id`, `title` |
| `ReleaseTitleClearedEvent` | `release_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xe389e363509d8f8829a6ccf779d77306936e36e638e37a063fc3a5665c80b556/contracts) `0xe389e363509d8f8829a6ccf779d77306936e36e638e37a063fc3a5665c80b556`
- [Testnet](https://suiscan.xyz/testnet/object/0x19186883ff4f5bb0942c3c0ce22f41edb30e7fae8887e244dba65d4769b1312f/contracts) `0x19186883ff4f5bb0942c3c0ce22f41edb30e7fae8887e244dba65d4769b1312f`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_title/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/release_title/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
