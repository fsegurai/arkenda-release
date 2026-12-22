---
label: "Read aloud and dictation"
description: "Have a note read to you, or speak into it: where each works, which voice and language it uses, the controls, and why nothing is sent to a speech service."
order: 12
tags: ["notes","accessibility","privacy","editor"]
---

# Read aloud and dictation

Arkenda can read a note to you (**Read aloud**) and type what you say into a note (**Dictate**). Both use your
device's own speech engine, in the app's language, and **neither sends audio or text to a speech service**. Where
the device has no on-device engine, the action is not offered.

## Read aloud

**Read aloud** reads the text you selected, or the whole note when nothing is selected. Run it from the command
palette or from a note's **…** menu. The front matter and code blocks are left out, and the Markdown marks are not
spoken: a link reads as its text and a picture as its description.

- A small player bar shows while it reads (**Reading aloud · 3 of 40**), with **Play**/**Pause** and **Stop**.
  **Escape** stops too, unless a dialog or menu is open and takes that Escape.
- Arkenda reads one sentence or two at a time. **Pause** stops the sentence being spoken, and **Play** reads that
  sentence again from its start.
- If a sentence fails, reading stops and a message tells you why: **This device has no voice for this language.
  Add one in the system's speech settings.**, or **Reading aloud stopped: the system's voice did not answer.**

### Voice and language

Arkenda reads in the app's language (for example `es-CR`). It uses a voice installed on your device for exactly that
language, else one for the same base language (`es`), and the system's default voice among them first. A voice that
needs the internet is never used.

| Where | What reads |
| --- | --- |
| Linux desktop | speech-dispatcher (`spd-say`) where it is installed, else the voices the window's engine has |
| Windows desktop | The voices of Windows' own speech settings |
| Android | Android's text-to-speech, with the voices installed on the phone |
| The web | The on-device voices of your browser |

When none of these answers, Read aloud is not offered.

## Dictate

**Dictate** types what you say at the cursor of the open note. Start it from the **Dictate** button (a microphone,
at the end of the toolbar row), or from the command palette. While it listens, the words you are saying show at the
cursor, and each finished phrase is inserted there as one undo step.

- Press the button or run **Dictate** again, or press **Escape** in the editor, to stop. What was heard is still
  inserted. Silence also ends it (**Nothing was heard. Dictation stopped.**).
- Switching notes or closing the editor ends it, and a note you cannot edit does not offer it.
- The first time, your system or browser asks to use the microphone. If you refuse, you get **Dictation could not
  use the microphone. Allow it and try again.**

### Language and the speech model

Arkenda dictates in the app's language, and tries a few close variants when the device lacks that exact one:
English also tries `en-GB`; Spanish tries `es-ES`, `es-US`, `es-MX` and `es-419`; Portuguese uses `pt-BR`.

When the device can download the language's speech model but does not have it yet, a message says **Dictation needs
this language's speech model on this device.** with a **Download** button. After the download, dictation starts
again. If no model is available, you get **This device cannot dictate in this language.**

### Where it works

| Where | Dictation |
| --- | --- |
| The web | In browsers whose speech recognition can run on the device (Chrome's on-device mode). Other browsers have no **Dictate**. |
| Android | Android 12 and later with an on-device recognizer. Model downloads are offered on Android 13 and later. |
| Desktop app | Not offered for now. |
| iOS | Not offered. |

Arkenda never starts a recognizer that could send audio to the vendor's cloud: if the browser or phone cannot
promise the audio stays on the device, there is no **Dictate** at all.

## Related

- [The editor](editor.md) and its toolbar, where the microphone button lives.
- [The desktop layout](desktop-layout.md#reading-aloud) and [Phone and tablet](phone-and-tablet.md) for the player
  bar on each.
