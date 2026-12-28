---
title: Music Protocol
description: Connect songs, recordings, and releases without duplicating works.
---

A studio take and a live take of *I Will Always Love You* can share a single composition. Each take gets a recording ID. A release can include both takes, in order.

| Object | What it identifies | Fixed at creation |
| --- | --- | --- |
| [Composition](/move/music-protocol/composition/) | The written work | Its own ID |
| [Recording](/move/music-protocol/recording/) | A performance captured as a master | One composition ID |
| [Release](/move/music-protocol/release/) | A single, EP, or album | A nonempty, ordered list of distinct recording IDs |

## Immutable core, optional extensions

Create the objects with `miso_music`. Each constructor returns a new object and an admin capability bound to its ID. Share the object for public access. Give the capability to the administrator who will manage it.

Keep the work’s identity when correcting [titles](/move/framework/composition-title/) or changing [cover art](/move/framework/release-cover-art/). Create a new release if the track order changes. Keep both IDs if your app shows earlier editions.

## Parties and attribution

Use [Parties](/move/party-protocol/) to credit writers on the composition, performers on the recording, and contributors on the release. Read the credited name for that role. A performer can use a stage name on one recording and their own name on another.

Anyone can reference a shared composition or recording. Verify the creator’s authority independently. To sell Records, obtain each recording administrator’s [authorization](/move/framework/release-license/) for the release.

## Share types

A work can exist without shares. When you need a split, the administrator can issue [composition shares](/move/framework/composition-share/) or [recording shares](/move/framework/recording-share/) once for that work. Both use the same Move share type. Verify the **issuance ID** to distinguish holdings. No per-song currency package is required.

## Where money flows

1. A [sale](/move/framework/record-sale/) routes proceeds through the release license to recording royalty pools.
2. A [recording revenue share](/move/framework/recording-revenue-share/) can route part of a recording’s income to the composition pool.
3. The [royalty pool](/move/framework/royalty-pool/) distributes each deposit across registered stakes in that currency. A credit or an unregistered holding earns no part of that deposit.

## Miso Link

[Miso Link](https://github.com/misofm/link) resolves industry identifiers through a configured SuiNS namespace. Compare the returned object’s type and package ID with the expected target.

| Identifier | Expected target |
| --- | --- |
| ISWC | Composition |
| ISRC | Recording |
| UPC or GTIN | Release |

The namespace controller can change a mapping, and the parent domain can expire. A lookup returns an address. Verify rights and industry registrations separately.

[Build your first release locally](/move/music-protocol/integrating/)
