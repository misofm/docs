---
title: Party Link
description: Manage a Party’s external profiles as one ordered list.
---

Build a `PartyLinks` value with `new`. Use each platform’s `add` function to validate the input, then pass the complete list to `set_links` with the mutable Party and matching `PartyAdminCap`. Include existing links you want to keep. An empty list clears the links.

A Party can store up to 50 distinct platform types. Each payload must contain 1–2,048 bytes. To group several labeled destinations, use [Party Link Custom](/move/framework/party-link-custom/).

Read `links` by platform type. Validate destinations before opening them. A stored link alone provides no proof that the Party controls the destination.

## Platform formats

| Platform | Accepted input |
| --- | --- |
| [Amazon Music](/move/framework/party-link-amazon-music/) | Exactly 10 bytes of uppercase letters and digits. |
| [Apple Music](/move/framework/party-link-apple-music/) | 1 to 20 bytes of digits. |
| [Audiomack](/move/framework/party-link-audiomack/) | 1 to 64 bytes of lowercase letters and digits, plus `-_`. |
| [Bandcamp](/move/framework/party-link-bandcamp/) | 1 to 63 bytes of lowercase letters and digits, plus `-`. |
| [Bandsintown](/move/framework/party-link-bandsintown/) | 1 to 20 bytes of digits. |
| [Bluesky](/move/framework/party-link-bluesky/) | 3 to 253 bytes of letters and digits, plus `.-`. |
| [Custom](/move/framework/party-link-custom/) | `labels` and `urls`, equal length, 1 to 20 pairs. Each label 1 to 40 bytes. Each URL any non-empty text, unchecked here. |
| [Deezer](/move/framework/party-link-deezer/) | 1 to 20 bytes of digits. |
| [Discord](/move/framework/party-link-discord/) | 2 to 32 bytes of letters and digits, plus `-`. |
| [Email](/move/framework/party-link-email/) | Any text with a length of 1–2,048 bytes. |
| [Facebook](/move/framework/party-link-facebook/) | 1 to 50 bytes of letters and digits, plus `.`. |
| [Instagram](/move/framework/party-link-instagram/) | 1 to 30 bytes of letters and digits, plus `._`. |
| [Merch](/move/framework/party-link-merch/) | Any text with a length of 1–2,048 bytes. |
| [Patreon](/move/framework/party-link-patreon/) | 1 to 64 bytes of letters and digits, plus `_`. |
| [Songkick](/move/framework/party-link-songkick/) | 1 to 20 bytes of digits. |
| [SoundCloud](/move/framework/party-link-soundcloud/) | 1 to 64 bytes of lowercase letters and digits, plus `-_`. |
| [Spotify](/move/framework/party-link-spotify/) | Exactly 22 bytes of letters and digits. |
| [Threads](/move/framework/party-link-threads/) | 1 to 30 bytes of letters and digits, plus `._`. |
| [Tidal](/move/framework/party-link-tidal/) | 1 to 20 bytes of digits. |
| [TikTok](/move/framework/party-link-tiktok/) | 1 to 24 bytes of letters and digits, plus `._`. |
| [Twitch](/move/framework/party-link-twitch/) | 1 to 25 bytes of letters and digits, plus `_`. |
| [Website](/move/framework/party-link-website/) | Any text with a length of 1–2,048 bytes. |
| [X](/move/framework/party-link-x/) | 1 to 15 bytes of letters and digits, plus `_`. |
| [YouTube](/move/framework/party-link-youtube/) | Exactly 24 bytes of letters and digits, plus `-_`; starts with `UC`. |
| [YouTube Music](/move/framework/party-link-youtube-music/) | Exactly 24 bytes of letters and digits, plus `-_`; starts with `UC`. |

## Check a platform payload

```move
public fun add<Platform: drop>(self: &mut PartyLinks, _: Platform, data: vector<u8>) {
    let platform = type_name::with_defining_ids<Platform>();
    assert!(!self.entries.contains(&platform), EPlatformAlreadyAdded);
    assert!(self.entries.length() < MAX_LINKS, ETooManyLinks);
    assert!(!data.is_empty(), EEmptyData);
    assert!(data.length() <= MAX_DATA_LENGTH, EDataTooLong);
    self.entries.insert(platform, data);
}
```

## Move reference

### `party_link::party_link`

| Call | Returns |
| --- | --- |
| `new()` | `PartyLinks` |
| `add<Platform: drop>(self: &mut PartyLinks, _: Platform, data: vector<u8>)` | `()` |
| `links(party: &Party)` | `VecMap<TypeName, vector<u8>>` |
| `set_links(party: &mut Party, cap: &PartyAdminCap, links: PartyLinks)` | `()` |

| Event | Fields |
| --- | --- |
| `PartyLinksSetEvent` | `party_id: ID, links: vector<PartyLinkEntry>` |
| `PartyLinksClearedEvent` | `party_id: ID` |

**Abort codes**

`0` ETooManyLinks · `1` EEmptyData · `2` EDataTooLong · `3` EPlatformAlreadyAdded

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xe147c283ce2993944aae24da2fa2918153f50505f75903ba8e15caff74074681/contracts) `0xe147c283ce2993944aae24da2fa2918153f50505f75903ba8e15caff74074681`
- [Testnet](https://suiscan.xyz/testnet/object/0xcaab5bd23e1ff82208641dcfac42311eedeb85217b036530f7244f65b01ff5d0/contracts) `0xcaab5bd23e1ff82208641dcfac42311eedeb85217b036530f7244f65b01ff5d0`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/party_link/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
