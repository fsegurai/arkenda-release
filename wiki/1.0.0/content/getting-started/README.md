---
label: "Getting started"
description: "Install Arkenda 1.0.0 on Linux, Windows, Android or the web, and open your first vault."
order: 1
breadcrumbTitle: "Getting started"
tags: ["getting-started","install"]
keywords: ["download","deb","rpm","AppImage","apk","vault"]
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
---

# Getting started

## Install

Every download of 1.0.0 is on [its release page](https://github.com/fsegurai/arkenda-release/releases/tag/v1.0.0).

- Linux: the `.deb` (Debian, Ubuntu) and `.rpm` (Fedora, openSUSE) packages are the recommended downloads; the `.AppImage` runs anywhere. On Arch Linux, the AUR package `arkenda-bin`.
- Windows: the Microsoft Store, or the setup `.exe` and `.msi` from the release page. The release-page installers are not code-signed, so SmartScreen may warn the first time you run one: choose **More info ▸ Run anyway**. The Store version is signed by Microsoft and shows no warning.
- Android: the `.apk` (arm64, Android 7 or later) from the release page; later versions update from inside the app.
- Web: the website at https://fsegurai.github.io/arkenda-release/, with a playground to try it in the browser.

### Arch Linux (pacman)

Each stable release carries a signed pacman repository, so Arch Linux and its derivatives update Arkenda with the system.

1. Download `arkenda-pacman.asc` from the release page, then import the key and trust it. The key is yours to check: compare its fingerprint (`gpg --show-keys --with-fingerprint arkenda-pacman.asc`) with the one on the release page before you trust it.

   ```sh
   sudo pacman-key --add arkenda-pacman.asc
   sudo pacman-key --lsign-key <fingerprint>
   ```

2. Add the repository to `/etc/pacman.conf`:

   ```ini
   [arkenda]
   Server = https://github.com/fsegurai/arkenda-release/releases/latest/download
   ```

3. Install it: `sudo pacman -Sy arkenda-bin`.

Updates arrive with `sudo pacman -Syu`. Betas are never in the repository. Arkenda's own updater stands down on this install: **Settings ▸ About** says that updates come through pacman. The AUR package `arkenda-bin` is the same package, built by your AUR helper.

## Your first vault

A vault is where your notes live. In the browser and on a phone, Arkenda starts with a vault of its own on the
device. On the desktop you can also open a folder as a vault: every note is then a plain Markdown file in that
folder, which other apps and tools can read too.

Read [Folder vaults](../guides/file-vault.md) for how notes are stored as files.

## Next

- [What changed in 1.0](../guides/whats-new-in-1-0.md), if you used 0.5.x.
- [Guides](../guides/README.md) for each part of the app.
- [What's new in 1.0.0](../changelog.md).
