---
title: Framework
description: Add metadata, distribution, royalties, and audio to your catalog.
---

Use Framework packages to add data and behavior to [Parties](/move/party-protocol/) and [music objects](/move/music-protocol/). Start with a task, then check the calls, limits, and events on each package page.

## How extensions work

For a song title, pass the composition and its matching admin cap to [Composition Title](/move/framework/composition-title/). The extension writes a dynamic field under the composition’s UID. Readers can look up the title without a cap. Check whether an optional field exists before borrowing it.

### Actions and plugins

An action uses authority for one operation. For example, [Party Wallet](/move/framework/party-wallet/) takes a Party cap to collect funds. A plugin uses a type as proof that its code ran. For example, a pressing administrator can authorize the [sale](/move/framework/record-sale/) and [delivery](/move/framework/record-delivery/) witnesses separately.

### How revenue moves

A [release license](/move/framework/release-license/) divides incoming payments among recording pools by track. A [recording revenue share](/move/framework/recording-revenue-share/) can pay part of a master’s earnings into its composition pool. Register a stake in each [royalty pool](/move/framework/royalty-pool/) before expecting a payout.

## Composition Extensions

| Package | Use it to |
| --- | --- |
| [Composition Credits](/move/framework/composition-credits/) | Credit writers and their roles on a composition. |
| [Composition Lyrics](/move/framework/composition-lyrics/) | One zstd-compressed lyrics entry per ISO 639-1 language on a composition. |
| [Composition Share](/move/framework/composition-share/) | Issue a fixed supply of shares for an existing song. |
| [Composition Title](/move/framework/composition-title/) | Set the title of a written work. |

## Recording Extensions

| Package | Use it to |
| --- | --- |
| [Recording Advisory](/move/framework/recording-advisory/) | Mark explicit content on a recording. |
| [Recording Credits](/move/framework/recording-credits/) | Credit performers, producers, and other contributors on a recording. |
| [Recording Genre](/move/framework/recording-genre/) | Classify a recording under genres from the shared vocabulary, set by its admin. |
| [Recording Language](/move/framework/recording-language/) | Store a recording's ordered ISO 639-1 languages, or an explicit instrumental claim. |
| [Recording Master](/move/framework/recording-master/) | Attach verified source audio to a recording by blob ID. |
| [Recording Master Access](/move/framework/recording-master-access/) | Give an enclave access to a specific master under explicit terms. |
| [Recording Share](/move/framework/recording-share/) | Issue shares for a master independently of the underlying composition. |
| [Recording Transcode](/move/framework/recording-transcode/) | Attach a streaming rendition and preview to a recording master. |
| [Recording Transcode Access](/move/framework/recording-transcode-access/) | Authorize decryption of the current stream for an administrator or listener. |

## Release Extensions

| Package | Use it to |
| --- | --- |
| [Release Cover Art](/move/framework/release-cover-art/) | An album cover and optional per-track cover overrides on a Release. |
| [Release Credits](/move/framework/release-credits/) | List primary and featured artists on a release. |
| [Release Description](/move/framework/release-description/) | Store a release's description as one verbatim, bounded string. |
| [Release Genre](/move/framework/release-genre/) | Tag a Release with genres from the shared genre vocabulary. |
| [Release Kind](/move/framework/release-kind/) | Label a Release with a free-form kind such as Album, EP, or Mixtape. |
| [Release Title](/move/framework/release-title/) | Store a release's title as one verbatim, bounded string. |
| [Release Track Data](/move/framework/release-track-data/) | Store one value per release track, aligned to the track list at construction. |
| [Release Track Iterator](/move/framework/release-track-iterator/) | Enforce one step per track in release order. |

## Party Extensions

| Package | Use it to |
| --- | --- |
| [Party Avatar](/move/framework/party-avatar/) | Set a square profile image for a Party. |
| [Party Featured Pressing](/move/framework/party-featured-pressing/) | Highlight one edition on a Party profile. |
| [Party Genre](/move/framework/party-genre/) | Tag a Party with genres from the shared genre vocabulary. |
| [Party Group](/move/framework/party-group/) | Invite a Party to a group and track consent on both sides. |
| [Party Hero](/move/framework/party-hero/) | Choose a banner image for a Party profile. |
| [Party Link](/move/framework/party-link/) | Manage a Party’s external profiles as one ordered list. |
| [Party Name](/move/framework/party-name/) | Set or change a Party’s display name. |
| [Party Profile](/move/framework/party-profile/) | Update a Party’s biographies, country, and languages together. |
| [Party Wallet](/move/framework/party-wallet/) | Collect assets sent to a Party address with its admin cap. |

[Compare all 25 supported link formats](/move/framework/party-link/#platform-formats)

## Records and Player

| Package | Use it to |
| --- | --- |
| [Player](/move/framework/player/) | Create a personal object for a listener’s wallet and stored items. |
| [Player Storage](/move/framework/player-storage/) | Store, borrow, lock, and withdraw objects in a Player. |
| [Player Wallet](/move/framework/player-wallet/) | Collect objects, coins, and funds sent to a Player. |
| [Record](/move/framework/record/) | Create an edition and issue numbered copies of a licensed release. |
| [Record Access](/move/framework/record-access/) | Prove control of a Record for the current Sui epoch. |
| [Record Audience Seal](/move/framework/record-audience-seal/) | Limit decryption to holders of selected releases, editions, or copy numbers. |
| [Record Delivery](/move/framework/record-delivery/) | Give a numbered Record directly to a recipient without collecting payment. |
| [Record Sale](/move/framework/record-sale/) | Sell copies of a Pressing at one price in one currency. |
| [Record Sale Allowance](/move/framework/record-sale-allowance/) | Use a funder’s Sui allowance to buy a Record for another address. |

## Royalties

| Package | Use it to |
| --- | --- |
| [Royalty Pool](/move/framework/royalty-pool/) | Register shares and claim a work’s royalties in one currency. |
| [Recording Revenue Share](/move/framework/recording-revenue-share/) | Allocate part of a recording’s shares to its composition. |
| [Release License](/move/framework/release-license/) | Collect every recording admin’s consent and route revenue by track. |
| [Royalty Grant](/move/framework/royalty-grant/) | Pay a recipient part of a stake’s royalties in one currency. |
| [Royalty Advance](/move/framework/royalty-advance/) | Exchange an upfront payment for an active royalty grant in one transaction. |

## Audio

| Package | Use it to |
| --- | --- |
| [Audio](/move/framework/audio/) | Read verified audio metadata and locate its Walrus blob. |
| [Audio Channel Layout](/move/framework/audio-channel-layout/) | Describe the speaker assigned to each channel of a master. |
| [Audio Format Pcm](/move/framework/audio-format-pcm/) | Validate the dimensions and digest of a PCM master. |
| [Audio Transcoder](/move/framework/audio-transcoder/) | Request an encrypted stream and a public preview from one master. |
| [Audio Verifier](/move/framework/audio-verifier/) | Check a signed PCM analysis before attaching a master. |
| [Enclave](/move/framework/enclave/) | Register an attested signing key under an application’s image policy. |

## Libraries

| Package | Use it to |
| --- | --- |
| [Account](/move/framework/account/) | Send each multisig member a card describing the signing configuration. |
| [Cover Art](/move/framework/cover-art/) | Value type for a still image plus an optional animation, referenced by Walrus blob IDs. |
| [Credit](/move/framework/credit/) | Store a display name and distinct roles in a credit. |
| [Escrow](/move/framework/escrow/) | Hand off an object after the recipient accepts it. |
| [Functional Checks](/move/framework/functional-checks/) | Run cross-package tests for metadata, audio, and Party links. |
| [Genre](/move/framework/genre/) | Create and look up genres by name. |

## Compatibility and deployments

Package IDs on these pages come from Miso’s mainnet and testnet deployment manifests as of December 18, 2026. Before submitting a transaction, [check the network and core IDs](/move/music-protocol/integrating/#check-package-ids). Verify that the selected extensions depend on the same generation of the core types. An address from an earlier deployment can still resolve to a valid object.

A revision identifies the source used for a page. Compare the published module and its dependencies with that revision before integrating. Local test results cover the source in the checkout. They do not verify deployed bytecode or establish an audit.
