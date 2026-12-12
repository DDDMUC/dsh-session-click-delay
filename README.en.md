# dsh-session-click-delay

Holds the first click on a sidebar session row for a moment, so a double click can
reach DSH's own rename dialog.

[简体中文](README.md) | English

## What it solves

DSH's session rows switch sessions on `click`, but its rename dialog only opens on the
`dblclick` that follows the second click. A fast double click therefore switches away
first - the row you just renamed is no longer the one you are looking at.

One click cannot know whether a second is coming, so this plugin holds the first one:
- a second click arrives inside the hold -> both are swallowed and DSH's own
  `dblclick` opens its dialog;
- nothing arrives -> the click is **replayed**, and the session opens as usual.

A slow double click (say 350ms apart) is handled too: the replay has already navigated,
so the plugin **reopens the previous session** and leaves the dialog on the row that was
double clicked.

## What it does not do

**It has no rename UI and calls no rename endpoint.**

The dialog belongs to DSH. This plugin only makes sure the gesture reaches it.

- draws no glyph and adds no styling;
- serves no HTTP route;
- never touches the header title.

## Settings

| Setting | Default | Range | Meaning |
|---|---|---|---|
| Click delay | 250 ms | 0-600 | How long the first click is held; **0 turns it off** |

Stored in `localStorage` under `dsh-session-click-delay:hold-ms`; the next click reads it,
so no reload is needed.

## Install

    dsh plugin --profile web add dsh-session-click-delay

Restart DSH afterwards.

## Known limits

- Only clicks on the **title** are held. The row's buttons are unaffected.
- Only **unselected** rows: clicking the open session is not delayed, so a row never
  feels dead.
- Keyboard-activated clicks (`detail === 0`) are not intercepted.

## License

MIT
