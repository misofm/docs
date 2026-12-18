---
title: Move packages
description: Choose the Sui packages your application needs for identity, music, and distribution.
---

Start with the object your app needs to create or read. Add an extension when you need more data or a payment flow.

| Goal | Package | Result |
| --- | --- | --- |
| Identify a person, group or label | [Party Protocol](/move/party-protocol/) | A Party ID and a capability to manage it |
| Register a song, master or track list | [Music Protocol](/move/music-protocol/) | A work ID, its relationships and an admin capability |
| Add metadata, issue shares or sell Records | [Framework](/move/framework/) | Independent extensions and transaction flows |

## Choose a starting point

- **Build a catalog.** Read [how music objects relate](/move/music-protocol/), then attach [titles](/move/framework/composition-title/) and [artist credits](/move/framework/recording-credits/).
- **Distribute revenue.** [Issue shares](/move/framework/recording-share/) and [register stakes](/move/framework/royalty-pool/) in each payout currency.
- **Sell a release.** Obtain [track approvals](/move/framework/release-license/), create an [edition](/move/framework/record/) and [open a sale](/move/framework/record-sale/).
- **Play a recording.** Attach a [master](/move/framework/recording-master/), create a [transcode](/move/framework/audio-transcoder/) and check [listener access](/move/framework/recording-transcode-access/).

## Before you submit a transaction

Use the [integration guide](/move/music-protocol/integrating/) to check the network and package IDs. Match admin capabilities by object ID. A Party credit, a holding of shares and an admin capability each answer a different question. None alone establishes legal ownership.

The core packages use Apache-2.0. Check the [source licenses](/licensing/) for each extension.
