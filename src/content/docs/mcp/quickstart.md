---
title: Send your first request
description: Find a recording on testnet and look up its credits.
---

Use Bash, curl, and jq to inspect the server. You can discover tools and read recording credits without an account. Only the optional last step requires a [read token](/mcp/authentication/).

[Choose the right endpoint](/mcp/#choose-a-network) if you already have an integration. You can also [inspect a complete HTTP request](#http-request-format) before building a client.

## 1. Discover the server

Run these commands in one shell. The helper sends one JSON-RPC request per HTTP POST. Each request describes the client and protocol version. The MCP method and tool headers must match the JSON body.

```bash
MCP_URL=https://api.testnet.miso.fm/v1/mcp
VERSION=2026-07-28

miso_rpc() {
  local method="$1" name="$2" args="$3" body
  local -a headers=()
  if [[ -n "$name" ]]; then
    headers+=(-H "Mcp-Name: $name")
  fi
  case "$name" in
    list_my_parties|get_party|prepare_party_creation|get_party_request)
      headers+=(-H "Authorization: Bearer ${MISO_ACCESS_TOKEN:?Set a token for this network}")
      ;;
  esac
  body=$(jq -nc --arg version "$VERSION" --arg method "$method" \
    --arg name "$name" --argjson args "$args" '{
      jsonrpc:"2.0", id:1, method:$method,
      params:({_meta:{
        "io.modelcontextprotocol/protocolVersion":$version,
        "io.modelcontextprotocol/clientInfo":{name:"catalog-demo",version:"1.0"},
        "io.modelcontextprotocol/clientCapabilities":{}
      }} + (if $name == "" then {} else {name:$name,arguments:$args} end))
    }') || return 1
  curl -sS --fail-with-body "$MCP_URL" \
    -H 'Content-Type: application/json' \
    -H 'Accept: application/json, text/event-stream' \
    -H "MCP-Protocol-Version: $VERSION" -H "Mcp-Method: $method" \
    "${headers[@]}" --data-binary "$body"
}

miso_rpc server/discover '' '{}' | jq '.result.supportedVersions'
```

Expect `["2026-07-28"]`. Skip `initialize` and session headers. The server handles each request independently.

## 2. List tools

```bash
miso_rpc tools/list '' '{}' | jq -r '.result.tools[].name' | sort
```

Look for `list_recordings` and `get_recording_credits`. The server lists both [public lookups](/mcp/catalog/) and [account tools](/mcp/tools/). It checks permissions when you call a tool.

## 3. Find a recording and its credits

```bash
recording=$(miso_rpc tools/call list_recordings '{"limit":1}' |
  jq -ec '.result.structuredContent.items[0] // empty')
if [[ -n "$recording" ]]; then
  args=$(jq -c '{recordingId:.id}' <<<"$recording")
  miso_rpc tools/call get_recording_credits "$args" |
    jq '.result.structuredContent.credits // .result.content // .error'
fi
```

Each credit identifies a Party, its display name and its roles. Use the display name for artist billing. To find the writers, pass the recording’s `compositionId` to `get_composition_credits`.

If you get no recording, inspect the full `list_recordings` response. An empty `items` array means the page has no recordings. [Check for tool errors](/mcp/troubleshooting/) before retrying.

## 4. Read your Parties (optional)

[Authorize your client](/mcp/authentication/) for `parties:read`. Use a short-lived testnet token. The prompt below keeps its value out of shell history. Avoid shell tracing and shared machines.

```bash
read -rsp 'Testnet access token: ' MISO_ACCESS_TOKEN
echo
miso_rpc tools/call list_my_parties '{}' | jq '.result // .error'
unset MISO_ACCESS_TOKEN
```

Inspect `error` first, then `result.isError`. Read the payload in `result.structuredContent` when present. Clients that only receive a text block can parse its JSON from `result.content[0].text` after checking for errors.

An account with no Parties returns this payload.

```json
{"parties": [], "next_cursor": null}
```

For another page, pass the returned cursor as a string. Stop at `null`. See the [tool reference](/mcp/tools/) for profile and draft calls.

## HTTP request format

Here’s the request the helper sends for a read. Replace `ACCESS_TOKEN` with a testnet access token in your client. Keep credentials out of the JSON arguments.

```http
POST /v1/mcp HTTP/1.1
Host: api.testnet.miso.fm
Content-Type: application/json
Accept: application/json, text/event-stream
Authorization: Bearer ACCESS_TOKEN
MCP-Protocol-Version: 2026-07-28
Mcp-Method: tools/call
Mcp-Name: list_my_parties

{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": {"name":"catalog-demo","version":"1.0"},
      "io.modelcontextprotocol/clientCapabilities": {}
    },
    "name": "list_my_parties",
    "arguments": {}
  }
}
```

For `server/discover` and `tools/list`, keep `_meta` and leave out `name`, `arguments`, `Mcp-Name` and `Authorization`. Match `Mcp-Method` to the JSON-RPC method on every call.

## Client requirements

Use [MCP over HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports). A server or native client can connect directly. Browser integrations need an allowed origin on the target network. Requests over 65,536 bytes are rejected. The gateway limits each IP to 240 requests per minute, including OAuth and Admin activity. [Handle failures](/mcp/troubleshooting/) before retrying.
