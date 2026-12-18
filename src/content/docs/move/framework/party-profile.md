---
title: Party Profile
description: Update a Party’s biographies, country, and languages together.
---

`party_profile` stores one profile card on a [Party](/move/party-protocol/): biographies, country, and languages. Use it to render or edit a Party's profile page.

## The Profile Card

Example: Dolly Parton's Party sets a one-line biography, country `US`, and language `en`. The card is one value on the Party:

```move
public struct Profile has drop, store {
    bio_short: String,
    bio_long: Option<String>,
    country: Option<CountryCode>,
    languages: vector<LanguageCode>,
}
```

| Field | Rule |
| --- | --- |
| `bio_short` | Required, 1 to 300 bytes. |
| `bio_long` | Optional; 1 to 8,192 bytes when present. The limit is a storage backstop, not an editorial one. |
| `country` | Optional ISO 3166-1 alpha-2 code, such as `US`. |
| `languages` | Up to 10 ISO 639-1 codes, such as `en`, with no duplicates. |

Lengths count UTF-8 bytes. `CountryCode` and `LanguageCode` come from the pinned `country_code` and `language_code` packages. Their `new` aborts unless the string is an assigned code.

Each Party has at most one card, under `PartyProfileKey()`. It holds no name, genres, or join date: see [`party_name`](/move/framework/party-name/), [`party_genre`](/move/framework/party-genre/), and the Party's `PartyCreatedEvent`.

## Replacing the Card

`set_profile(party, cap, bio_short, bio_long, country, languages)` writes the whole card. There are no per-field setters: read the card, edit client-side, send every field. Build codes in the same transaction with `country_code::new` and `language_code::new`.

Validation runs before the cap check (excerpt; the rest builds the event, checks the cap with `uid_mut`, and writes):

```move
assert!(!bio_short.is_empty(), EEmptyBioShort);
assert!(bio_short.length() <= MAX_BIO_SHORT_LENGTH, EBioShortTooLong);
bio_long.do_ref!(|bio| {
    assert!(!bio.is_empty(), EEmptyBioLong);
    assert!(bio.length() <= MAX_BIO_LONG_LENGTH, EBioLongTooLong);
});
assert!(languages.length() <= MAX_LANGUAGES, ETooManyLanguages);
let mut seen = vec_set::empty<LanguageCode>();
languages.do_ref!(|language| {
    assert!(!seen.contains(language), ELanguageAlreadyListed);
    seen.insert(*language);
});
```

A new card overwrites the existing one. An equal card writes and emits nothing.

`clear_profile(party, cap)` removes the card and reclaims its storage; silent when none is set. Read with `has_profile(party)` and `profile(party)` (aborts when none is set), then `bio_short`, `bio_long`, `country`, and `languages`.

Biographies are user-controlled text: sanitize before rendering. A profile is the Party administrator's unverified claim.

Use [Party Link](/move/framework/party-link/), [Party Avatar](/move/framework/party-avatar/), and [Party Hero](/move/framework/party-hero/) for the other profile fields.

## Failure Cases

| Situation | Result |
| --- | --- |
| An empty `bio_short` | `set_profile` aborts with `EEmptyBioShort` (0). |
| A `bio_short` over 300 bytes | `set_profile` aborts with `EBioShortTooLong` (1). |
| A `bio_long` of `some("")` | `set_profile` aborts with `EEmptyBioLong` (2). |
| A `bio_long` over 8,192 bytes | `set_profile` aborts with `EBioLongTooLong` (3). |
| More than 10 languages | `set_profile` aborts with `ETooManyLanguages` (4). |
| A language listed twice | `set_profile` aborts with `ELanguageAlreadyListed` (6). |
| Another Party's admin cap | `set_profile` and `clear_profile` abort with `miso_party::party::EUnauthorized` (0), after the validation above. |
| Reading a Party with no card | `profile` aborts with `ENoProfile` (5). |

## Events

| Event | Fields |
| --- | --- |
| `PartyProfileSetEvent` | `party_id`, `bio_short`, `bio_long`, `country`, `languages`; only when the card changes |
| `PartyProfileClearedEvent` | `party_id`; only when a card was removed |

The set event carries the whole card, with `country` and `languages` as code strings. Indexers need not read the Party.

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xf30801445c610511a67197c127602d359a71c3aee61357eab610412c078b9659/contracts) `0xf30801445c610511a67197c127602d359a71c3aee61357eab610412c078b9659`
- [Testnet](https://suiscan.xyz/testnet/object/0xc11be953c2de8e44386da54f6728336e284a114fa24a5996463b758fa67ae7f6/contracts) `0xc11be953c2de8e44386da54f6728336e284a114fa24a5996463b758fa67ae7f6`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_profile/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_profile/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
