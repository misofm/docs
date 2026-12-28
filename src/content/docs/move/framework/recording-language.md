---
title: Recording Language
description: Store a recording's ordered ISO 639-1 languages, or an explicit instrumental claim.
---

`recording_language` stores the ordered ISO 639-1 language codes a recording is performed in, for filtering, search, and lyric matching. An empty list means instrumental; a missing list means nothing has been claimed.

## Three States

Whitney Houston's "I Will Always Love You" sets `[en]`. Its instrumental version, a separate Recording, sets an empty list. A recording with nothing set has no field.

| Stored value | `has_languages` | `languages` returns | Meaning |
| --- | --- | --- | --- |
| No field | `false` | aborts with `ENoLanguages` | No claim has been made. |
| `[]` | `true` | an empty vector | The admin asserts the recording is instrumental. |
| `[en, es]` | `true` | the codes in the stored order | Sung or spoken in these languages; first is conventionally predominant. |

Test for instrumental with `has_languages(recording) && languages(recording).is_empty()`. A missing field is never instrumental, and an empty list is never unknown. `clear_languages` removes the field, including an instrumental claim, returning to "no claim".

## Setting the Languages

The list is a `vector<LanguageCode>` from the pinned [`language_code`](https://github.com/unconfirmedlabs/language_code/tree/0b317ca1e9122c75440e4d2c801079feb4b7a366) package, stored under `RecordingLanguageKey()`. `language_code::new` accepts only ISO 639-1 codes, so every `LanguageCode` is valid. In a programmable transaction, call `language_code::language_code::new` per code, collect the results (empty for instrumental), and pass the vector to `set_languages`:

```move
public fun set_languages(
    recording: &mut Recording,
    cap: &RecordingAdminCap,
    languages: vector<LanguageCode>,
) {
    assert!(languages.length() <= MAX_LANGUAGES, ETooManyLanguages);
    let mut seen = vec_set::empty<LanguageCode>();
    languages.do_ref!(|language| {
        assert!(!seen.contains(language), ELanguageAlreadyAdded);
        seen.insert(*language);
    });
    let recording_id = object::id(recording);
    let uid = recording.uid_mut(cap);
    if (df::exists(uid, RecordingLanguageKey())) {
        let current: &mut vector<LanguageCode> = df::borrow_mut(uid, RecordingLanguageKey());
        if (*current == languages) return;
        *current = languages;
    } else {
        df::add(uid, RecordingLanguageKey(), languages);
    };
    emit(RecordingLanguagesSetEvent {
        recording_id,
        languages: languages.map_ref!(|language| language.code()),
    });
}
```

- **At most 10 codes, no repeats.** `MAX_LANGUAGES` is 10. The count is checked before repeats.
- **Order is kept.** The same codes reordered are a new value that writes and emits.
- **Only the recording's admin can write.** The core checks the recording ID on the cap at runtime.
- **Every event is a real change.** Setting the held list writes and emits nothing.

Reads are permissionless. `languages(recording)` returns a reference to the stored vector. Check `has_languages` first.

## Failure Cases

| Situation | Result |
| --- | --- |
| A code outside ISO 639-1 | `language_code::new` aborts with its `EInvalidLanguageCode` before `set_languages` runs. |
| More than 10 codes | `set_languages` aborts with `ETooManyLanguages` (1). |
| A repeated code | `set_languages` aborts with `ELanguageAlreadyAdded` (2). |
| Reading a recording with no field | `languages` aborts with `ENoLanguages` (0). |
| A cap for another recording | `EUnauthorized` (0) in the core module when `uid_mut` checks the object ID. |
| Setting the list already held, or clearing when absent | No write and no event. |

## Events

| Event | Fields |
| --- | --- |
| `RecordingLanguagesSetEvent` | `recording_id`, `languages` (the two-letter codes as strings, in order; empty means instrumental) |
| `RecordingLanguagesClearedEvent` | `recording_id` |

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x946fe4d534ddfabf31e39258a5ccdddeb0f680e607982a3887448c5c82256dec/contracts) `0x946fe4d534ddfabf31e39258a5ccdddeb0f680e607982a3887448c5c82256dec`
- [Testnet](https://suiscan.xyz/testnet/object/0x732fce56a6eda9f6a19b0fd531dbf89fb72d3ad36c5b1355578802cfcb2ab0d6/contracts) `0x732fce56a6eda9f6a19b0fd531dbf89fb72d3ad36c5b1355578802cfcb2ab0d6`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_language/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_language/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
