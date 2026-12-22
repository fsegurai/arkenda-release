---
label: "Local API"
description: "A small REST API on your computer for scripts that do not speak MCP: how to turn it on, the token, every route with its method, parameters and permissions, the answers and errors, curl examples, limits and what keeps it local."
order: 32
tags: ["api","rest","mcp","integrations","desktop"]
---

# Local API

The Local API is a small REST API for scripts on **this computer**. It reads your notes, and with a second switch it
can make a few changes. It shares the server and the token of the [MCP server](mcp.md), so read that guide first if
you also use AI assistants. It is **desktop only**, **off by default** and **experimental**: routes and answers may
still change.

Nothing leaves your computer because of the API itself. What a script reads goes wherever the script sends it.

## Turn it on

1. Open **Settings ▸ Plugins & labs ▸ AI apps (MCP)** and turn on the **MCP server**.
2. Turn on **HTTP (localhost only)**. You can set a **Port** (a whole number from 1024 to 65535); left empty, the app
   picks a free one.
3. Turn on **Local API**. It is its own switch, so MCP over HTTP can run without it. Its **Example request** shows a
   ready-made `curl` line.
4. Copy your **Bearer token** (**Show**, then copy). The token in the example is a placeholder.

```
curl -H "Authorization: Bearer <token>" http://127.0.0.1:<port>/api/v1/notes
```

The API serves the vault of the window that runs the server. With the Local API off, every `/api/v1` path answers
`404`.

## The token

Every request must carry `Authorization: Bearer <token>`. The token is the same one HTTP uses: 43 characters, made
for this install, kept on this device. Keep it secret: whoever has it can read your vault while the server runs.
**Regenerate** (on the same page) makes a new one and disconnects every client that uses the old one.

## Read routes

All of them are `GET` and need no write grant. Query parameters are the tools' arguments of the same names (see
[What a client can use](mcp.md#what-a-client-can-use)). An unknown, repeated or malformed parameter is a `400` that
names it.

| Route | Query parameters | Same as the tool |
| --- | --- | --- |
| `/api/v1/notes` | `pinned` (`true` or `false`), `type`, `tag`, `limit` (1 to 100) | `list_notes` |
| `/api/v1/notes/{id}` | none | `read_note` |
| `/api/v1/notebooks` | none | `list_notebooks` |
| `/api/v1/tags` | `limit` (1 to 100) | `list_tags` |
| `/api/v1/search` | `q` (required), `limit` (1 to 50) | `search` (`q` is its `query`) |

A method a path does not have answers `405` with the `Allow` list of the methods it has (for example
`Allow: GET, POST` on `/api/v1/notes`).

## Write routes

A write route needs **three things**, all of them:

1. **API writes** is on in the panel, under **Local API** (off by default; turning on **Allow writes** for MCP never
   turns it on). Without it the route answers `403` with `denied`, before anything reaches the app.
2. **Allow writes** is on (the same switch as MCP). Without it the answer is `403` too.
3. **You confirm each change in Arkenda.** The same dialog as for an MCP client opens, naming the client **Local
   API**, and the request waits for your answer (up to about two minutes, then it is refused). **Allow once** covers
   that change only. **Allow until the Local API is turned off** also covers the next changes of any script using the
   API, until you turn off **HTTP**, **Local API** or **API writes**, change the port, use **Revoke all sessions**,
   turn off **Allow writes**, stop the server or restart Arkenda. A change that can overwrite content asks every
   time, whatever you chose before; none of the routes below is one of those today.

| Method and route | Body (JSON object) | Same as the tool |
| --- | --- | --- |
| `POST /api/v1/notes` | `title`, `body` (both optional) | `create_note` |
| `PATCH /api/v1/notes/{id}` | `title` and/or `body` (at least one) | `update_note` |
| `POST /api/v1/notes/{id}/append` | `text` (required) | `append_to_note` |
| `PUT /api/v1/notes/{id}/tags` | `tags` (a list of text; it replaces the tags) | `set_tags` |
| `PUT /api/v1/notes/{id}/status` | `status` (a status id, or `null` to clear it) | `set_status` |
| `POST /api/v1/notes/{id}/move` | `notebookId` (a notebook id, or `null` for none) | `move_note` |
| `DELETE /api/v1/notes/{id}` | none (it moves the note to the trash, which you can restore) | `trash_note` |

Nothing is deleted for good. Only these seven changes are routed. The other tools (tasks, comments, restoring
versions, batch edits) stay MCP-only for now.

**Bodies.** Send a JSON object with `Content-Type: application/json` (a charset is fine); any other type answers
`415`. The body is at most 1 MiB (`413` over it) and must arrive within 10 seconds (`408`). Malformed JSON, text that
is not an object, a key the tool does not have, a value of the wrong type or over its limit, and a missing required
key are all a `400`; the message names the key, never the value. The note comes from the `{id}` in the path: a body
`id` or `noteId` is accepted only when it is the same note, and a different one is a `400`. Query parameters are not
accepted on a write route.

**Answers.** `201` for a created note, `200` for every other change, with the tool's JSON (the note, as MCP shows
it). If you deny the dialog or it times out, the answer is `403` `denied`.

```
curl -X POST -H "Authorization: Bearer <token>" -H "Content-Type: application/json" \
  -d '{"title":"From a script","body":"Hello"}' http://127.0.0.1:<port>/api/v1/notes

curl -X PUT -H "Authorization: Bearer <token>" -H "Content-Type: application/json" \
  -d '{"tags":["inbox","script"]}' http://127.0.0.1:<port>/api/v1/notes/<id>/tags

curl -X DELETE -H "Authorization: Bearer <token>" http://127.0.0.1:<port>/api/v1/notes/<id>
```

## Answers and errors

A success is JSON (`Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`). An error is
`{"error": {"code": "...", "message": "..."}}` with a status that follows the code:

| Status | `code` | When |
| --- | --- | --- |
| `400` | `invalid` | an unknown, repeated or malformed parameter, a value over its limit, or a write body that is not a valid JSON object |
| `401` | none | the token is missing or wrong (an empty answer) |
| `403` | `denied` | the app refused the call: **API writes** or **Allow writes** is off, or you denied the change (an empty answer for a bad `Host` or an `Origin`) |
| `404` | `not_found` | no such route or note, or the Local API is off (an empty answer in that case) |
| `405` | `method_not_allowed` | a method the path does not have (the `Allow` header lists them) |
| `408` | `timeout` | a write's body took more than 10 seconds to arrive |
| `413` | `invalid` | the request is over 1 MiB |
| `415` | `unsupported_media_type` | a write without `Content-Type: application/json` |
| `429` | `busy` | more than 2 reads or 1 write at once, or too many sessions or calls |
| `503` | `stopped` | the server stopped or the token changed while the request ran |
| `504` | `timeout` | the app did not answer within 30 seconds (about two minutes for a write, which waits for you) |

## Limits

- At most **2 reads and 1 write at once**. One more of either kind gets `429` at once (a write's body is not even
  read), so a slow request can never use up the sessions MCP clients need. A write has a slot of its own because it
  waits for your answer.
- Each request is one short-lived session named **Local API**. Sessions are shared with MCP (8 in all, 4 calls at a
  time), and each request shows in the panel's **Sessions** and **Activity**, never with the content of your notes.

## Security

- **Only this computer.** The server listens on `127.0.0.1`, never on a network address.
- **The token is required** on every request, and the request's `Host` must be `127.0.0.1:<port>` or
  `localhost:<port>`.
- **No web pages.** A request with an `Origin` header (any web page, including sandboxed ones) is refused, and no CORS
  headers are ever sent, so a page cannot read the API.
- **You stay in control of writes.** Two switches and your confirmation are needed, as above. Turning off
  **Allow writes**, **API writes**, **Local API** or **HTTP**, or **Revoke all sessions**, ends the permission at once.
