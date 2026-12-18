---
title: Move integration
description: Build a single locally and check the package IDs before sending a transaction.
---

Create a composition, one recording, and a one-track release in one Move call. The following steps use Git and Sui CLI 1.84.1. They run locally without a wallet or gas.

## 1. Test the core package

```bash
git clone https://github.com/misofm/music-protocol.git
cd music-protocol
git checkout --detach 824594399a0c0f7de15e96800bbcbbb3427be6d2
sui move test
```

Expect 33 passing tests. If your count differs, check `git rev-parse HEAD` and `sui --version` before comparing results.

## 2. Build a single

Save this example as `sources/docs_example.move` in the local checkout. It uses the package’s existing address to compile alongside the core modules.

```move
module miso_music::docs_example;

use miso_music::{composition, recording, release};

public entry fun create_single(ctx: &mut TxContext) {
    let (song, song_cap) = composition::new(ctx);
    let (master, master_cap) = recording::new(&song, ctx);
    let track = release::new_release_track(&master);
    let (single, single_cap) = release::new(vector[track], ctx);

    composition::share(song);
    recording::share(master);
    release::share(single);

    transfer::public_transfer(song_cap, ctx.sender());
    transfer::public_transfer(master_cap, ctx.sender());
    transfer::public_transfer(single_cap, ctx.sender());
}
```

Run `sui move build`. The compiler should finish without errors. Building executes no transactions. Remove the example from the checkout when you finish.

## 3. Use your own package

In your app’s `Move.toml`, add the following dependency. Use your own module address for the example and keep the `miso_music` imports.

```toml
[dependencies]
miso_music = { git = "https://github.com/misofm/music-protocol.git", rev = "824594399a0c0f7de15e96800bbcbbb3427be6d2" }
```

To reuse an existing song, accept `&Composition` and pass it to `recording::new`. Omit the composition creation, sharing, and cap transfer. The existing administrator keeps control.

## Check package IDs

For network calls, match the RPC network and package generation. These are the published IDs from the deployment manifests on December 18, 2026.

| Network | Package | Published ID |
| --- | --- | --- |
| Mainnet | `miso_party` | `0x63c3ff806ddce83e190441b4f2c9aa39ca3eb4528ce9c9b0d63d6dbd43087e37` |
| Mainnet | `miso_music` | `0x83f86f6ac6d5fddaf88a74e4abe5655d05bbb1d169e7957e5daa0da32f324330` |
| Testnet | `miso_party` | `0xf41a636f34dd04eaa0f2d4c8336f884d0e846db178f9a4a76e4636b499fba6c7` |
| Testnet | `miso_music` | `0x87cccd86be883b1d074c5dfa855e0ce5787738c93e2ea6c0eeb0164e0f8b2e62` |

With a configured Sui client, run `sui client active-env`, then `sui client object <PACKAGE_ID>`. Confirm the package contains the expected modules. Check each [extension](/move/framework/) separately. If an object fails a type check, compare its defining package with the dependencies used by your transaction.

## Verify the result

After executing the call in your own application, check the transaction status and the three creation events. Match the recording’s composition ID to the song and the release’s only recording ID to the master. The sender should hold all three admin caps.

No audio, licenses, or shares exist yet. Add [master audio](/move/framework/recording-master/) and obtain [distribution approvals](/move/framework/release-license/) before opening a sale.

[Core source and tests](https://github.com/misofm/music-protocol/tree/824594399a0c0f7de15e96800bbcbbb3427be6d2) · [Party source and tests](https://github.com/misofm/party-protocol/tree/12b628fec89fd72ec96f22f709aa123658fa35db)
