---
label: "Text in images"
description: "Search for and copy the words in your pictures, read on your own device by the system's text recognition. Nothing is sent anywhere."
order: 13
tags: ["images","search","ocr","experimental"]
---

# Text in images

Arkenda can read the words in the pictures of your notes (a screenshot, a photo of a receipt, a scanned page) so that
you can **search for them** and **copy them**. It is off until you turn it on, and
it works in the desktop app on **Windows** and **Linux**, and on **Android**. The web version, macOS and iOS have no text recognition.

## Everything stays on the device

The reading is done by the engine your system already has. Arkenda never sends a picture or a word to a service.
What is read is kept only on the device that read it, in a store of its own: it is never written into your notes, and it
is never synced, published, exported or written to the logs. Each device reads its own pictures. Turning the feature off
stops it at once, and asks whether to **also delete the text read** (**Delete**) or keep it for later (**Keep**).

On **Android** the reader is Google's ML Kit, bundled in the app, so the recognition itself needs no download and no
network. That library also ships Google's usage-statistics transport, which can ask for network access; Arkenda sends
no picture or recognized text through it, but we have not captured its traffic, so treat that as the library's
own behavior rather than a promise of ours.

## Turn it on

1. Open **Settings ▸ Sync & data ▸ Storage** and turn on **Text in images** (under Attachments).
2. The card shows which engine Arkenda found and the languages it can read, by name:
   - **Windows** uses its own text recognition. If it finds none, add an OCR language in the Windows settings
     (**Time & language ▸ Language & region**).
   - **Linux** uses **tesseract**. Install it and a language pack for your language, for example `tesseract-ocr-eng`
     (and `tesseract-ocr-spa` for Spanish), then choose **Check again**.
   - **Android** uses ML Kit, which reads **Latin script** only (so English, Spanish, French and the like); Cyrillic,
     Greek, Arabic and Chinese text is not read there.
3. **Check again** looks for the engine once more, so you do not have to restart after installing one.

## What it reads, and when

- It reads the pictures stored in your vault (PNG, JPEG, GIF and WebP) of up to 16 MB and 100 megapixels, one at a
  time, a few seconds after the vault opens and only while the app is idle. It waits while you type and while the
  window is hidden, so it never slows your writing down. The card shows how far it is (for example "120 of 480") and
  why it waits.
- A photo taken with the camera turned is read upright, using its orientation.
- A picture that cannot be read (too large, or damaged) is noted and never tried again; a busy engine is tried again a
  little later. When you add a language, the pictures are read again once for it.
- Two copies of the same picture are read once. A picture that is no longer used anywhere is forgotten.
- On **Linux** the reading uses one processor thread, so it stays out of your way.
- On **Android** it reads only while the device is charging, because reading is slow work and uses battery. Turn on
  **Also on battery** on the card to let it read unplugged too.
- The device keeps at most 50,000 characters per picture and about 200 MB in all; the oldest are dropped first and are
  not read again by themselves.
- With several vaults, each keeps its own pictures' text; one store serves them all.

## Search

A note is found by the words in the pictures it shows. The result says **in an image** before its snippet, which is
taken from the picture's text. A word in the note's own text ranks above the same word in a picture.

## Copy text

- In the picture viewer, the text button reads **Copy text** once the picture has been read: it copies what was read
  and says "Copied". Before that it reads **Read text**: it reads the picture now ("Reading…"), then says "No text
  found" or turns into **Copy text**. Screen readers hear the same.
- In a note's preview, right-click (or long-press) a picture and choose **Copy text from image**; a picture that has not been read yet is read first.

A picture with no words says so and leaves your clipboard alone.

## Clear the text

**Settings ▸ Sync & data ▸ Storage ▸ Text in images ▸ Clear recognized text** removes everything read, on this device
and from search, after you confirm. Your pictures stay, and the feature, if on, reads them again.
