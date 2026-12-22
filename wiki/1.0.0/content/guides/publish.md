---
label: "Publish notes as a website"
description: "The Publish plugin turns the notes, notebooks and booklets you choose into a static website and sends it to a GitHub or GitLab repository, where Pages serves it. You sign in with a one-time code, preview what will change, and publish by hand."
order: 20
tags: ["publish","plugins","website","github","gitlab"]
---

# Publish notes as a website

The **Publish** plugin turns the notes you choose into a static website and sends it to a repository on GitHub or
GitLab, where Pages serves it. You decide what goes on the site, you see what will change before anything is sent,
and you publish by hand: Arkenda never publishes on its own.

Publish is a built-in plugin that is **off by default** and works only in the **desktop** apps (Linux, Windows,
macOS) and on **Android**. The web version and iOS do not have it. Turn it on in **Settings ▸ Plugins & labs**; its
own page, **Settings ▸ Plugins & labs ▸ Publish**, then holds your accounts and your sites.

## Sign in

Under **Accounts**, choose **Add GitHub.com**, **Add GitLab.com** or **Add self-hosted GitLab…**. Sign-in uses a
one-time code: Arkenda shows a code and a page to open, you enter the code there and approve Arkenda. Arkenda never
sees your password, and the access token stays in this device's keychain; the page of the app never reads it.

- **GitHub** access is read and write on your repositories, including private ones, and turning Pages on. It
  does not reach your email or other settings.
- **GitLab** access is the full API, because GitLab has no narrower choice that can create projects and turn on
  Pages.
- **Self-hosted GitLab** needs GitLab 17.3 or later, an `https://` address reachable on the internet, and an
  application you created there (Preferences, Applications) with the `api` scope, not confidential. Paste its
  **Application ID**.
- An account shows **Signed in**, or **Sign in again** when the token expired or was revoked. **Sign out** removes
  the token from this device. GitHub cannot revoke the access from Arkenda, so it stays listed in
  `github.com/settings/applications` until you remove it there.

A site remembers which account it uses, but not the token. On another device that has no sign-in for the account,
the site is listed and says **Sign in to GitHub as …**; it cannot publish until you sign in there.

## Make a site

A site is a repository, a branch and the notes you choose to publish there. Choose **New site…** under **Sites** and
go through four steps (**Edit** on a site opens the same steps):

1. **Where.** Pick the account, then **Create a new repo** (a name and **Public**, **Internal** or **Private**;
   Arkenda creates it when you save) or **Use an existing repo** (search your repositories, or enter `owner/repo`).
   Then the branch and the folder:
   - **GitHub:** the branch defaults to `gh-pages`, and the folder is **/ (repo root)** or **/docs**, the two
     folders GitHub Pages can serve. GitHub Pages on a private repository needs a paid GitHub plan.
   - **GitLab:** the site goes in `public/`, and Arkenda adds a small `.gitlab-ci.yml` with a `pages` job that
     serves it. If the repository already has its own `.gitlab-ci.yml`, Arkenda leaves it alone and tells you to add
     a `pages` job that publishes `public/` for your branch.
   - Nothing changes in the repository until the first publish. Arkenda writes only to the branch and folder you
     chose.
2. **What.** Tick **Notebooks** (with **Include sub-notebooks**, so notes added later to a ticked notebook are
   published next time), add **Single notes**, and tick **Booklets**. A note can be in several sites; a site needs at
   least one item.
3. **Look.** **Site title** (up to 120 characters), **Theme** (**Auto**, **Light** or **Dark**), **Navigation**
   (**Sidebar tree** or **Top bar**), **Search** (a box that runs in the reader's browser from a small index file),
   a **Table of contents on each page**, **Ask search engines not to index it (noindex)** (adds a `noindex` tag and a
   `robots.txt`; anyone with the link can still read the site), **Include each note's Markdown source** and the small
   **"Built with Arkenda"** footer. **Properties (frontmatter)** says how many keys are removed from the source;
   **Keep properties** shows custom properties on each page. It is off by default.
4. **Privacy check.** **Check now** reads your notes on this device, sends nothing, and tells you how many links to
   unpublished notes become plain text, how many embeds of unpublished notes are left out, and how many images are
   copied.

Choose **Save site**. Other plugins can add output formats beside **Website** to the Look step; none is built in.

## Preview and publish

Publishing always starts with a preview, which builds the site on this device and sends nothing. Start it from:

- the site's own card under **Sites** (**Preview**);
- the command palette: **Publish site…**;
- a notebook's menu or a booklet's **…** menu: **Publish…**. Arkenda opens Publish and finds the sites that hold
  it, or says it is in no site's selection.

The preview lists the files **Added**, **Changed** and **Removed**, how many stay as they are, and
`N to upload · N site`. It also warns about links that become plain text, embeds left out, images that are not on
this device (they show a placeholder), and large files. Files over 50 MB get a warning, and files over 95 MB are
not published. **Sample page** draws one page from your notes as it will look.

Choose **Publish**. Arkenda checks the branch first, then sends one commit and turns Pages on if needed. Cancelling
before the commit is sent leaves the site as it is. When it ends, it shows **Your site is at** the address; Pages
may take a minute to update.

Publishing is safe to repeat. Files that left the selection are removed from the site and stay in the repository
history. Files Arkenda never wrote are never removed.

If the branch changed outside Arkenda since your last publish (**Repo changed outside Arkenda**), or already holds
content Arkenda did not publish (**This branch already has content**), publishing asks first. **Overwrite…** publishes
on top of those commits: nothing is deleted from history, but the site stops showing their changes. **Open repo**
lets you look first. An empty repository needs a first commit (a README, for example) before the first publish.

## What a site contains

- One `.html` page for each note, with stable paths, a navigation tree, tags and (when turned on) `search.html` and
  its index. Internal links between published notes stay links; links to notes you did not publish become plain
  text, and an embed of an unpublished note shows a short placeholder.
- The images and files the published notes reference, in `assets/`. Nothing else from your vault is copied.
- Each note's Markdown source in `_source/`, when **Include each note's Markdown source** is on. The source carries
  the note's `id` and no other property unless **Keep properties** is on, and readers can download it.
- A `.nojekyll` file, so GitHub Pages serves `_source/`.

## Limits

- A publish sends at most 20,000 files and 256 MB at once.
- A site holds up to 500 notebooks, 5,000 single notes and 500 booklets.
- Repository names use letters, digits, dots, dashes and underscores. Arkenda does not write under
  `.github/workflows`.
- Removing a site (**Remove**) forgets it in Arkenda only. The repository and the pages already published stay
  where they are.

## Sites sync with the vault

A site's settings (not the tokens) are stored with the vault, so your other devices list it. Each device needs its own
sign-in to publish. The notes' text is never sent to GitHub or GitLab until you publish.
