---
title: Public catalog tools
description: Look up music, credits, ownership, sales and royalties without connecting a wallet.
---

Use these tools to read public data on [one network](/mcp/#choose-a-network). You can [try a lookup](/mcp/quickstart/) without signing in.

## Pass arguments

- Pass an object with the exact field names below. A `?` marks an optional field. Omit the `?` in JSON. Use `{}` for no arguments.
- Use full Sui IDs and addresses with `0x` and 64 hex digits. Provide the address explicitly. Public tools never select a connected wallet.
- Send comma-separated ID lists as one string, up to 50 IDs. Use the full coin type for `currency` and `coinType`.
- For paginated results, set `limit` to an integer from 1 to 100 (default 20). Send `nextCursor` as `cursor` with the same filters until it returns `null`.

## Read results

Check `error` and `result.isError` before using `result.structuredContent`. Keep large integers as decimal strings until you can parse them exactly. Use the currency’s decimals to display base units.

For example, use `get_recording_credits` for artist billing. A credit alone tells you nothing about a royalty split. Check issuance, stakes and pool registrations separately.

Inspect the exact input and output schemas with the [Bash helper](/mcp/quickstart/).

```bash
miso_rpc tools/list '' '{}' | jq '.result.tools[] | select(.name == "get_recording") | {inputSchema, outputSchema}'
```

## Network

| Tool | Arguments | Use |
| --- | --- | --- |
| `get_network_config` | None | Read public settings and the configured settlement currency. |
| `get_current_epoch` | None | Check the live Sui epoch for record access. |

## Compositions

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_compositions` | `cursor?`, `limit?` | Browse written works, newest first. |
| `get_composition` | `compositionId` | Read a composition and its shareholder data. |
| `get_composition_title` | `compositionId` | Read the title of a written work. |
| `get_composition_credits` | `compositionId` | Read credited writers, their display names and roles. |
| `get_composition_lyrics` | `compositionId` | Read the composition's public lyrics in every available language. |
| `get_lyrics_by_language` | `compositionId`, `language` | Read lyrics for a composition and language code. |
| `get_composition_issuance` | `compositionId` | Check composition share issuance, supply and decimals. |
| `get_revenue_share_terms` | `compositionId` | Read the composition's terms for sharing recording revenue. |
| `get_composition_revenue_shares` | `compositionIds`, `currency` | Check revenue sharing for comma-separated composition IDs in a currency. |
| `get_work_titles` | `ids` | Resolve comma-separated composition or recording IDs to titles. |
| `list_composition_recordings` | `compositionId`, `cursor?`, `limit?` | Find recordings of a written work. |

## Recordings

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_recordings` | `cursor?`, `limit?` | Browse recordings, newest first. |
| `get_recording` | `recordingId` | Read a recording, its composition ID and shareholder data. |
| `get_recording_credits` | `recordingId` | Read performer and production roles. Use the credited display name for artist billing. |
| `get_recording_genres` | `recordingId` | Read genres for a recording. |
| `get_recording_languages` | `recordingId` | Check languages and instrumental status. |
| `get_recording_advisory` | `recordingId` | Check the explicit content advisory. |
| `list_recording_masters` | `recordingId` | Read master and stream metadata. This does not grant decryption access. |
| `get_recording_issuance` | `recordingId` | Check recording share issuance, supply and decimals. |
| `get_recording_authorizations` | `recordingId` | Count release authorizations for a recording. |
| `get_recording_revenue_share` | `recordingId` | Read the composition's stake in this recording. |
| `list_recording_releases` | `recordingId`, `cursor?`, `limit?` | Find releases containing a recording. |

## Transcodes

| Tool | Arguments | Use |
| --- | --- | --- |
| `get_transcode` | `recordingId`, `masterBlobId` | Check the transcode job for one master by its Walrus blob ID. |

## Releases

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_releases` | `cursor?`, `limit?` | Browse releases and their ordered recording IDs. |
| `get_release` | `releaseId` | Read the immutable track order for one release. |
| `get_release_title` | `releaseId` | Read a release title. |
| `get_release_kind` | `releaseId` | Read the release kind, such as EP or album. |
| `get_release_description` | `releaseId` | Read the release description. |
| `get_release_credits` | `releaseId` | Read primary and featured artist billing for a release. |
| `get_release_cover_art` | `releaseId` | Read cover art and track overrides. |
| `get_release_genres` | `releaseId` | Read release genres. |
| `get_release_license` | `releaseId` | Inspect track splits, approvals, license state and available actions. |
| `get_next_edition` | `releaseId` | Check whether another pressing can be created. |
| `list_release_tracks` | `releaseId` | Read tracks in release order with display metadata. |

## Release summaries

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_release_summaries` | `cursor?`, `limit?`, `ids?` | Browse releases with display metadata or look up comma-separated IDs. |
| `get_release_summary` | `releaseId` | Read a release with its title, credits and artwork. |

## Pressings

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_pressings` | `cursor?`, `limit?`, `releaseId?` | Find editions, optionally for one release. Includes availability and sale terms. |
| `get_pressing` | `pressingId` | Browse an edition's indexed supply, authorized methods and sale state. |
| `get_live_pressing` | `pressingId` | Check the current supply and sale state directly on Sui immediately before buying. |

## Records

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_records` | `cursor?`, `limit?`, `pressingId?`, `owner?` | List numbered copies. Filter by either owner or pressingId, never both. |
| `get_record` | `recordId` | Look up one copy and its ownership. |
| `get_record_access` | `recordId` | Inspect the listener access claim for a Record. |

## Receipts

| Tool | Arguments | Use |
| --- | --- | --- |
| `get_purchase_receipt` | `digest` | Read a purchase receipt by Sui transaction digest. |

## Parties

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_parties` | `cursor?`, `limit?`, `country?` | Browse public Parties, optionally by uppercase country code. |
| `get_public_party` | `partyId` | Read a public Party profile, links, images and featured pressing. No management rights required. |
| `get_party_genres` | `partyId` | Read genres associated with a Party. |
| `list_party_releases` | `partyId`, `cursor?`, `limit?` | List releases crediting a Party. |
| `list_party_listings` | `partyId`, `cursor?`, `limit?` | List a Party's releases with their first pressings. |
| `list_party_audiences` | `partyId` | Read audiences administered by the Party address. |
| `list_party_members` | `partyId` | Read group members, invitation states and actions. |
| `get_party_membership` | `partyId`, `memberId` | Check one group and member pair. |
| `list_party_memberships` | `partyId` | List the groups a Party participates in. |

## Genres and enclaves

| Tool | Arguments | Use |
| --- | --- | --- |
| `list_genres` | None | List the genre vocabulary. |
| `get_genre` | `genreId` | Look up a genre by ID. |
| `get_enclave_policy` | `policyId` | Read trusted image measurements and policy version. |
| `get_enclave_key` | `policyId`, `publicKey` | Check a signing key against its enclave policy. |

## Royalties

| Tool | Arguments | Use |
| --- | --- | --- |
| `get_royalty_pools` | `workIds`, `currency` | Inspect pools, unsettled funds and settlement estimates for comma-separated work IDs and a currency. |
| `get_royalty_stakes` | `ids` | Look up royalty stakes by comma-separated IDs. |
| `get_royalty_stake` | `stakeId` | Read a stake's shares and pool registrations. |
| `get_royalty_grant` | `grantId` | Inspect grant terms, repayment, state and available actions. |
| `get_royalty_advance` | `offerId` | Read the terms and state of an advance offer. |

## Addresses and objects

| Tool | Arguments | Use |
| --- | --- | --- |
| `get_record_audience` | `audienceId` | Read the releases, editions and copy ranges admitted to an audience. |
| `get_address_balance` | `address`, `coinType` | Read one coin type's balance for a public address in base units. |
| `list_address_balances` | `address` | Read coin balances for a supplied public address. |
| `list_address_parties` | `address` | List Parties administered by a supplied public address. |
| `list_address_caps` | `address`, `kind?` | Look up administration capabilities by address and optional kind. |
| `get_objects` | `ids` | Read public object metadata by comma-separated IDs. |
| `get_object` | `objectId` | Inspect a Sui object's type, reference and owner. |
| `list_address_objects` | `address`, `type?` | Read objects owned by a public address, optionally filtered by type. |
| `list_address_escrows` | `address` | Read incoming and outgoing escrows for an address. |
| `get_escrow` | `escrowId` | Inspect an escrow by ID. |
| `get_allowance` | `allowanceId` | Read public allowance details and funder. |
| `get_player` | `playerId` | Look up a Player and its owner. |
| `list_address_royalties` | `address` | Read claimed royalties and estimated accruals for an address and its Parties. |
| `list_address_stakes` | `address`, `issuanceId?` | Find an address's royalty stakes, optionally by issuance. |
| `list_address_transactions` | `address`, `cursor?`, `limit?` | Browse settlement currency history for a public address. |
| `get_address_transaction` | `address`, `digest` | Read a settlement currency change by address and digest. |
