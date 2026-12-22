---
label: "The package and release"
description: "A package is a .zip (or, in developer mode, a folder) holding the manifest, one bundle and a few assets. Arkenda reads it without running it, checks every file, and installs it only when it passes."
order: 5
tags: ["plugins","api"]
---

# The package and release

A package is a `.zip` (or, in developer mode, a folder) holding the manifest, one bundle and a few
assets. Arkenda reads it without running it, checks every file, and installs it only when it passes.

## Layout

```text
reading-time/
  arkenda-plugin.json   ← the manifest, at the root or inside one top folder
  dist/main.js          ← the manifest's `entry`, the only code allowed
  release.json          ← signed packages only
  README.md, styles.css, icon.png …   ← optional assets
```

- A package whose files all sit in one top folder is read from inside that folder.
- `arkenda-plugin.json` must be there and be JSON (`missing-manifest`, `manifest-not-json`).
- The file named by `entry` must be there (`missing-entry`).
- `release.json`, when present, must be JSON and exactly `{ "catalog": …, "revocations"?: … }`
  (`release-not-json`, `release-file-invalid`).
- A manifest of kind `snippet-pack` is a [snippet pack](#snippet-packs): it needs a `snippets.json`
  (`missing-data`), and has no `entry`. A manifest of kind `theme` is a [theme package](#theme-packages): it needs a
  `theme.json` (`missing-data`), and has no `entry` either.
- A manifest of another kind than `plugin`, `snippet-pack` or `theme` (a font…) is refused with `not-a-plugin`:
  only plugins, snippet packs and theme packages can be installed in this version.

## Files

Allowed: the manifest, `release.json`, the entry and assets with one of these extensions:
`.css`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.woff2`, `.md`, `.txt` (`PLUGIN_ASSET_EXTENSIONS`).
Anything else is refused (`file-not-allowed`), including any other `.js`, `.mjs` or `.json` file.

Also refused:

- paths that are absolute or contain `..`, `\`, a drive letter or a control character (`unsafe-path`);
- symbolic links (`symlink`);
- two names that differ only by case (`duplicate`).

`__MACOSX/` and `.DS_Store` are skipped.

## Zip

Plain zip with deflate (or stored) files. Refused: no zip directory (`not-a-zip`); zip64, split or
encrypted archives, or another compression method (`unsupported-zip`); a file whose bytes do not
match its size or checksum (`corrupt`).

## Limits

<!-- generated:package-limits -->

`PLUGIN_PACKAGE_LIMITS`: Size limits of a plugin package, checked before and while it is unpacked.

| Limit | Value | Meaning |
|-------|-------|---------|
| `maxPackageBytes` | 5 MB | The `.zip` file, or the sum of the files of a folder. |
| `maxUnpackedBytes` | 5 MB | Every file once unpacked; a zip declaring more is refused before anything is inflated. |
| `maxFiles` | 64 | Files in the package, folders not counted. |
| `maxAssetBytes` | 1 MB | One asset (any file other than the manifest, `release.json` and the entry). |
| `maxPathLength` | 200 | Characters of a path inside the package. |

<!-- /generated:package-limits -->

A zip that declares more than the unpacked limit is refused before anything is inflated.

## Integrity

The manifest's `integrity` is `sha256-` plus the base64 SHA-256 of the entry's bytes. The install
refuses a bundle that does not match (`bundle-mismatch`), and the app checks the bytes again each
time it loads the plugin into the sandbox.

## Signing

Signed packages carry `release.json` and show as **Verified**. Three documents are signed:

| Document | Signed by | Covers |
|----------|-----------|--------|
| Catalog (allowlist) | Registry key | Every reviewed plugin and release, plus publisher keys. |
| Revocation list (denylist) | Registry key | Plugin versions every device must disable. |
| Release statement | Publisher key | `id`, `publisher`, `version`, `apiVersion`, `integrity`, sorted `permissions`. |

- **Algorithm:** Ed25519 through WebCrypto. A signature is `{ "kid", "sig" }` (`sig`: base64 of 64
  bytes).
- **Bytes signed:** the canonical JSON (RFC 8785, `canonicalJson`) of the document without its
  `signature` field.
- **Key rotation:** each trusted key has a `kid` and an optional `notAfter` date, after which it is
  refused.
- **Document types:** each document carries a `type` (`arkenda-plugin-catalog`,
  `arkenda-plugin-revocations`, `arkenda-plugin-release`); a signature never verifies a document of
  another type.
- **The install gate** (`verifyRelease`): the catalog signature, the publisher signature of the
  release (with that publisher's keys from the catalog only), the bundle against `integrity`, the
  revocation list, then compatibility. The installed manifest must match its catalog release
  exactly (`publisher`, `version`, `apiVersion`, `permissions`, `integrity`); the fields the publisher
  does not sign (`entry`, `contributes`, `platforms`…) are covered by the registry's signature of the
  catalog.

**Development packages** have no `release.json`. They install only with developer mode on (per
device, off by default), show as **Development**, and are never offered to your other devices.

> **Not available yet:** the app ships no registry key, so every signed package is refused today.
> Use development packages until the registry exists.

## Revocation

A revocation list names plugin versions with a small semver subset: `*`, `1.2.3`, `^1.2.3`,
`~1.2.3`, `>=1.2.3`, `<1.2.3`, space-separated comparators that must all match, and ` || `
alternatives. Build suffixes (`+build`) are ignored. A pre-release (`2.0.0-beta.1`) is revoked when
either reading of it matches (as its release or as just below it): the kill switch errs on the safe
side.

At startup, and each time the Installed tab opens, installed plugins are checked against the device's
last verified revocation list: a revoked plugin is turned off, shown with a banner, and cannot be
installed again (`revoked`).

## Installing

Settings ▸ Extensions ▸ Plugins ▸ Marketplace ▸ **Install from file…** (a `.zip`), or **Install
development package…** (a folder, in developer mode). Arkenda verifies the package, then shows a
review: every permission and what it means, the hosts it may ask for, and what it adds. Permissions
are granted later, when the user turns it on.

- The bundle is stored on this device only, keyed by `id@version`.
- The installed list and the on/off flag sync with the vault; other devices must fetch and verify
  the bundle themselves, and show "Not downloaded on this device" until then.
- The same or a newer version replaces the installed one; an older one is refused (`downgrade`).
- An id that belongs to an installed extension of another kind (a plugin and a snippet pack) is refused
  (`kind-mismatch`): uninstall the other one first.
- A built-in plugin's id cannot be installed (`built-in`).
- **Uninstall** turns the plugin off, removes it from the installed list and its storage on every
  device, and deletes its bundle from this device. Built-in plugins can only be turned off.

## Snippet packs

A snippet pack is a package of `kind: "snippet-pack"`: data only, no code, no sandbox and no permissions. It
installs through the same gate as a plugin (signed by the registry and the publisher, or unsigned in developer mode),
and its review dialog shows its kind and how many snippets it adds. Its snippets appear read-only in Settings ▸ Editor
▸ Snippets, grouped under the pack's name; a user can copy one into their own snippets to change it. Uninstalling
removes them, an update replaces them (after the changelog review), and a revocation turns them off.

```text
team-rituals/
  arkenda-plugin.json   ← kind: "snippet-pack", no entry, integrity, permissions or contributes
  snippets.json         ← the data file, always this name
  release.json          ← signed packages only
  README.md             ← optional assets (.md and .txt only)
```

The manifest is the usual [manifest](manifest.md) of a data kind (`schemaVersion: 2`, `kind`, id, name, version,
publisher…). The data file is a JSON object with `schemaVersion: 1` and 1 to 500 snippets:

```json
{
  "schemaVersion": 1,
  "snippets": [
    {
      "id": "standup",
      "label": "Daily standup",
      "description": "Yesterday, today, blockers.",
      "trigger": ";standup",
      "text": "## Standup {{date}}\n\n- Yesterday: \n- Today: \n- Blockers: "
    },
    { "id": "retro", "label": "Retro", "text": "### Went well\n\n### To improve\n\n[[Team notes]]" }
  ]
}
```

`id` (lowercase letters, digits and dashes) and `trigger` (no spaces) are unique inside the pack; `description` and
`trigger` are optional; any other key is refused (`unknown-field`). The text may use the snippet variables and fields
(`{{date}}`, `{{field:Name}}`…) like a snippet of your own.

<!-- generated:snippet-pack-limits -->

`SNIPPET_PACK_LIMITS`: The limits of a pack: the model's own (`SNIPPET_LIMITS`) and a cap on the whole file.

| Limit | Value | Meaning |
|-------|-------|---------|
| `count` | 500 | Snippets in a pack. |
| `text` | 20,000 | Characters of one snippet's text. |
| `bytes` | 1 MB | Bytes of the data file. |

<!-- /generated:snippet-pack-limits -->

A label is at most 80 characters, a description 160, a trigger 32 and an id 64.

### What a text may hold

A pack cannot make the app fetch or run anything, so every text (label, description, trigger and body) is plain text or
Markdown, and is refused when it holds:

- **HTML** (`html`): a `<` followed by a letter, `/`, `!` or `?`: tags, comments and declarations, and so an
  autolink such as `<https://…>`. `a < b` is fine.
- **A script or data address** (`script`): `javascript:` or `vbscript:` (even with whitespace inside), and `data:`,
  `file:`, `blob:`, `about:`, `filesystem:` or `view-source:` followed by something.
- **A URL with a host** (`url`): anything of the form `scheme://…` (`http://`, `https://`, `ftp://`, `ws://`…) and a
  link target that starts with `//`. A note renders a bare address as an embed card and an image address as a
  request, so a pack carries none.
- **A character reference** (`entity`): `&#58;`, `&#x3a;` and any other numeric reference, and a named one
  (`&colon;`, `&sol;`…) inside a link or image address. A renderer decodes them there, so they can spell an address
  the rules above would not see (`https&#58;//host/x.png`). The same rules also run on an address with its
  percent-encoding decoded. Elsewhere, `&amp;` and the like are fine.
- **Hidden or reordering characters** (`control`): control characters other than tab and line breaks, direction
  overrides and line separators.

Relative links, wikilinks (`[[Note]]`), `mailto:` and `tel:` stay. Code is shown as written, so `<` inside a code
span or a fenced code block is fine (`Array<string>`); a real tag in prose is still refused.

### Data file codes

Every problem of `snippets.json` is reported as `<path>: <message> [<code>]` (`pack-invalid` in the app):

| Code | Meaning |
|------|---------|
| `not-json`, `too-large` | The file is not UTF-8 JSON, or is over 1 MB. |
| `type`, `required`, `unknown-field` | A value of the wrong type, a missing key, a key the format does not have. |
| `unsupported-schema-version` | `schemaVersion` is not 1. |
| `empty`, `too-many`, `too-long` | No snippets, more than 500, or a text over its limit. |
| `duplicate` | Two snippets share an `id` or a `trigger`. |
| `invalid-id`, `invalid-trigger`, `invalid-text`, `invalid-value` | A malformed id, a trigger with spaces, a blank text, or another bad value. |
| `html`, `entity`, `script`, `url`, `control` | The text rules above. |

### Check, sign and publish

`plugin-check path/to/team-rituals` and the registry tool's `check` read the data file and report each problem as
`snippets.json <path>: <message> [<code>]`. `sign-release` signs the release as for a plugin, with the hash of
`snippets.json` as its integrity and no permissions, and `build` lists the pack in the catalog v2 with
`"kind": "snippet-pack"` (a plugin's entry has no `kind`). The catalog v1 does not list packs, so an app that
reads only v1 never takes one for a plugin.

## Theme packages

A theme package is a package of `kind: "theme"`: data only, no code, no sandbox and no permissions. It installs through
the same gate as a plugin and a snippet pack (signed by the registry and the publisher, or unsigned in developer
mode), and its review dialog shows its kind and the names of the themes it adds. Its app themes appear in
Settings ▸ Appearance next to the built-in ones, and its editor themes in the editor theme gallery, exactly as if a
plugin had registered them with `appearance.registerTheme` and `appearance.registerEditorTheme`; a theme's id is
`<package id>:<theme id>`. Uninstalling removes them (if one was in use, the default theme shows, as when a plugin's
theme goes), an update replaces them (after the changelog review), and a revocation turns them off.

```text
dusk-themes/
  arkenda-plugin.json   ← kind: "theme", no entry, integrity, permissions or contributes
  theme.json            ← the data file, always this name
  release.json          ← signed packages only
  README.md             ← optional assets (.md and .txt only)
```

The manifest is the usual [manifest](manifest.md) of a data kind (`schemaVersion: 2`, `kind`, id, name, version,
publisher…). The data file is a JSON object with `schemaVersion: 1`, and `themes` and/or `editorThemes`, at least one
entry in all:

```json
{
  "schemaVersion": 1,
  "themes": [
    {
      "id": "dusk",
      "label": "Dusk",
      "mode": "both",
      "tokens": { "--ark-color-bg": "#ffffff", "--ark-color-text": "#17171c", "--ark-color-accent": "#3366cc" },
      "darkTokens": { "--ark-color-bg": "#141416", "--ark-color-text": "#ececf0", "--ark-color-accent": "#88aaff" },
      "contrastTokens": { "--ark-color-text": "#000000" },
      "layout": "write"
    }
  ],
  "editorThemes": [
    {
      "id": "dusk-code",
      "label": "Dusk code",
      "mode": "dark",
      "ui": {
        "background": "#141416",
        "foreground": "#ececf0",
        "selection": "#2a3550",
        "cursor": "#88aaff",
        "activeLine": "#1c1c20"
      },
      "syntax": {
        "comment": "#7a7a88",
        "keyword": "#88aaff",
        "string": "#99cc99",
        "number": "#e0a060",
        "function": "#c8a0e8",
        "link": "#66bbdd"
      }
    }
  ]
}
```

Each entry is checked by the very rules a plugin's registration goes through, so what [Themes](surfaces.md#themes) and
[Editor themes](surfaces.md#editor-themes) say applies unchanged: an app theme is token values of the allowlist
(`THEME_TOKENS`) with an optional dark set, Contrast More set and layout, an editor theme is colours only, and text must
reach 4.5:1 contrast on its background. A package has no fonts, images or stylesheets: a value is refused when it holds
`url()`, `@import` (any `@`), `expression(`, `image()`, `attr()`, a semicolon, a brace, a backslash or a comment, when
it is a `var()` of anything but another colour token of the theme, or when its token is not on the allowlist. An unknown
field is refused too, in the file and in each entry. `id` (lowercase letters, digits and dashes, up to 64) is unique
inside its list; a `label` is 1 to 64 characters.

<!-- generated:theme-pack-limits -->

`THEME_PACK_LIMITS`: The limits of a package: the broker's own for editor themes, the same count for app themes, and a cap on the file.

| Limit | Value | Meaning |
|-------|-------|---------|
| `themes` | 16 | App themes in a package. |
| `editorThemes` | 16 | Editor themes in a package (`PLUGIN_EDITOR_THEMES_MAX`, what one plugin may register). |
| `bytes` | 256 KB | Bytes of the data file. |

<!-- /generated:theme-pack-limits -->

### Theme data file codes

Every problem of `theme.json` is reported as `<path>: <message> [<code>]` (`pack-invalid` in the app):

| Code | Meaning |
|------|---------|
| `not-json`, `too-large` | The file is not UTF-8 JSON, or is over 256 KB. |
| `type`, `required`, `unknown-field` | A value of the wrong type, a missing key, a key the format does not have. |
| `unsupported-schema-version` | `schemaVersion` is not 1. |
| `empty`, `too-many` | No theme at all or an empty list, or more entries than the limit. |
| `duplicate` | Two themes of a list share an `id`. |
| `invalid-theme`, `invalid-editor-theme` | An entry the plugin API would refuse: its message says which field and why. |
| `invalid-value` | Another bad value. |

### Check, sign and publish

`plugin-check path/to/dusk-themes` and the registry tool's `check` read the data file and report each problem as
`theme.json <path>: <message> [<code>]`. `sign-release` signs the release as for a plugin, with the hash of `theme.json`
as its integrity and no permissions, and `build` lists the package in the catalog v2 with `"kind": "theme"`. The catalog
v1 does not list theme packages, so an app that reads only v1 never takes one for a plugin.

## Publishing

The marketplace reads one registry, the GitHub repository
[`fsegurai/arkenda-marketplace`](https://github.com/fsegurai/arkenda-marketplace), served from
`https://fsegurai.github.io/arkenda-marketplace/`. You do not open a pull request: you sign a release, host the package over https and
submit the link, and a maintainer imports it:

1. Build your package and check it with `plugin-check` ([Testing](testing.md)); it must pass with no error.
2. Get the registry tool, `arkenda-registry.js` (it runs with Bun), from
   `https://fsegurai.github.io/arkenda-marketplace/tools/arkenda-registry.js`, and make your publisher key (once):

   ```sh
   curl -fsSLO https://fsegurai.github.io/arkenda-marketplace/tools/arkenda-registry.js
   bun arkenda-registry.js publisher-key --publisher your-id --name "Your Name"
   ```

   It prints your public publisher entry, which you submit, and your private key. Keep the key (and its `kid`) in a password
   manager or a CI secret; it never goes in an issue, a pull request or a chat.
3. Sign each release with it ([Signing](#signing)):

   ```sh
   ARKENDA_PUBLISHER_SIGNING_KEY=… ARKENDA_PUBLISHER_KID=… \
     bun arkenda-registry.js sign-release path/to/package-folder --plugin your-plugin-id
   ```

   It checks the package, signs the release statement and verifies the result as the app does, then prints the
   `publisherSignature` that you submit with the release.
4. Zip the package folder and host the zip over https (a release asset, your site, a bucket; at most 5 MiB) until the
   maintainer has imported it. The import takes a copy, because the app installs bundles only from the registry.
   Then submit the link through the repository's
   [Plugin submission](https://github.com/fsegurai/arkenda-marketplace/issues/new?template=plugin-submission.yml) issue form:
   the package URL, plugin id and version, the `publisherSignature`, for a new publisher its entry (public keys only: never
   paste a private key), for a new plugin its entry, and the box accepting section 5 of the license. Pull requests opened on
   GitHub are not merged: the repository is a read-only mirror. The repository's contributing guide has the details.
5. Optionally give the release day (`YYYY-MM-DD`) in the form: the community site uses it to sort by recently updated and for
   its feed. It is not part of the signed catalog.
6. The maintainer goes through the [review checklist](contributing.md#review-checklist) and runs the import (https only, size
   cap, the same package checks as `plugin-check`, the bundle's integrity and your signature). It opens a pull request in the
   maintainers' repository; once that is approved the registry signs the new catalog and lists the plugin.

The app trusts the registry's public key from 1.0 on, so an imported release installs as **Verified** on every
device. A package installed from a zip or a folder stays a development package, never offered to other devices.

## Error codes

Every code the app and `plugin-check` report for a package, and the
section that explains it:

<!-- generated:package-errors -->

| Section | Codes |
|---------|-------|
| [Limits](#limits) | `too-large`, `too-many-files`, `unpacked-too-large`, `file-too-large` |
| [Zip](#zip) | `not-a-zip`, `unsupported-zip`, `corrupt` |
| [Files](#files) | `unsafe-path`, `symlink`, `duplicate`, `file-not-allowed` |
| [Layout](#layout) | `missing-manifest`, `manifest-not-json`, `missing-entry`, `release-not-json`, `release-file-invalid` |
| [Snippet packs](#snippet-packs) | `missing-data`, `pack-invalid` |
| [Theme packages](#theme-packages) | `missing-data`, `pack-invalid` |
| [Signing](#signing) | `unsigned`, `catalog-invalid`, `catalog-signature`, `not-in-catalog`, `version-not-in-catalog`, `publisher-mismatch`, `api-version-mismatch`, `permissions-mismatch`, `integrity-mismatch`, `publisher-signature` |
| [Integrity](#integrity) | `bundle-mismatch` |
| [Revocation](#revocation) | `revocations-invalid`, `revoked` |
| [Compatibility](versioning.md#compatibility) (versioning.md) | `incompatible` |
| [Kind](manifest.md#kind) (manifest.md) | `not-a-plugin` |
| [Installing](#installing) | `built-in`, `downgrade`, `kind-mismatch`, `unexpected` |

<!-- /generated:package-errors -->

Manifest errors link to the [manifest reference](manifest.md#fields).
