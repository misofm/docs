---
title: Miso MCP
description: Browse music and royalties or connect an assistant to your Miso Admin account.
---

Miso’s Model Context Protocol (MCP) server lets an app look up music, credits, ownership and royalties without signing in. With your permission, it can also list the [Parties](/move/party-protocol/) you manage and prepare names for review. An app can’t sign for you, move funds, or publish a Party on its own.

## Choose a network

**Testnet** lets you read, draft, and approve individual creations in [Miso Admin](https://admin.testnet.miso.fm/). Use this server URL.

```text
https://api.testnet.miso.fm/v1/mcp
```

**Mainnet** lets you read and prepare drafts. Publishing from MCP drafts is disabled. Use this server URL.

```text
https://api.miso.fm/v1/mcp
```

Each network has its own accounts, connections, and drafts. Start on testnet. A mainnet Party won’t appear there.

## Explore the public catalog

Add the server URL to a client that supports sessionless MCP `2026-07-28`. Try asking **“Find the latest release and show its tracks, credited artists and available editions.”**

The assistant can call `list_releases`, then pass the first release’s `id` as `releaseId` to `list_release_tracks`, `get_release_credits` and `list_pressings`. Compare editions by supply and sale state. See all [public catalog tools](/mcp/catalog/).

## Connect an assistant

Connect only if you want the assistant to find your managed Parties or work with your drafts.

1. In your app, add a **remote HTTP MCP server**. Paste the server URL for your network. The app must support sessionless MCP `2026-07-28` and OAuth Client ID Metadata Documents.
2. Start the connection **from the app**. Sign in to Miso Admin in the browser it opens. For a first test, ask the app to request only `parties:read`.
3. Check the network, wallet, app domain, permissions, and return host. App developers supply their own display names. Decline any request you didn’t start.
4. Choose **Allow access** and finish the return to your app. The connection appears in Admin after the app exchanges the code.

Try asking your assistant to **list the Parties I manage and show each name and ID**. An empty list is a successful result. If you expected a Party, check the wallet and network in Admin.

For a second test, ask **show the public profile of the first Party on that list**. The app should use the returned ID, even if two names match.

## Manage access

Open Settings → Connections on [testnet](https://admin.testnet.miso.fm/settings/connections) or [mainnet](https://admin.miso.fm/settings/connections). Select the app by name and domain, then choose **Disconnect**. This removes that connection and its drafts. Other connections keep working. Public transactions remain on Sui.

**Disconnect all** also removes delegated wallet signers. Use it only when you intend to remove every connection. A wallet signer can have different permissions from an MCP app.

## Build an integration

- [Send your first request](/mcp/quickstart/) with curl. Discovery works without a wallet.
- [Implement OAuth](/mcp/authentication/) and limit your app’s permissions.
- [Look up tool arguments and results](/mcp/tools/).
- [Prepare a draft and track approval](/mcp/drafts/).
- [Troubleshoot a connection](/mcp/troubleshooting/).
