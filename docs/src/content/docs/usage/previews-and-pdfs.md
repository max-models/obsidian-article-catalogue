---
title: Previews and PDFs
description: Preview collages, PDFs outside the vault, and moving them there.
---

## Preview collages

For every article with a PDF, `obscat` renders `<articles>/<key>/<key>.pdf.jpg`:
the first pages of the PDF in a grid of four columns, embedded in the note
under `## Summary`.

```bash
obscat images                # render only previews that do not exist yet
obscat images --overwrite    # re-render every preview
obscat images --dpi 72       # change the resolution (default: 50)
```

The defaults keep a 16-page preview around 0.5 MB. `obscat images` also
deletes the `<key>.pdf_frontpage.jpg` images written by older versions. A
broken PDF is reported on stderr and makes the command exit with code 1 after
processing the other PDFs.

The articles folder must exist; otherwise `images` raises an error. An articles
folder without PDFs prints `Rendered 0 previews` and succeeds.

## PDFs inside the vault

By default the PDF lives next to the note:

```
articles/
└── <key>/
    ├── @<key>.md
    ├── <key>.pdf
    └── <key>.pdf.jpg
```

The note embeds it with `![[<key>.pdf]]` and has `pdf: [[<key>.pdf]]`. This
works on every device, and annotation plugins can open the PDF.

## PDFs outside the vault

To keep the vault small, point `obscat` at a folder outside it:

```bash
obscat config -p ~/Nextcloud/Papers
```

With a PDF folder:

- PDFs live at `<pdfs>/<key>.pdf`,
- notes have `pdf: file:///.../Papers/<key>.pdf` and a
  `[Open PDF](file:///...)` link in `## Full pdf`,
- the preview collage still lives in the vault, so it shows on every device.

Obsidian can only embed files inside the vault, so with an external PDF folder
the PDF is not shown inline and annotation plugins cannot open it directly.
The link also does not work on mobile; use the Nextcloud app there.

## Moving existing PDFs

If you already have articles in the vault, switch the configuration and move
the PDFs:

```bash
obscat config -p ~/Nextcloud/Papers
obscat move-pdfs
obscat images --overwrite    # re-render previews after a move if you like
```

`move-pdfs` moves `<articles>/<key>/<key>.pdf` to `<pdfs>/<key>.pdf` for the
entries of the `.bib` file, replaces the embedded PDF in each note by a link
and rebuilds the catalogue. Folders that are not in the `.bib` file are left
alone.

- The PDF folder must exist (`-p` is required if it is not configured).
- If a different file with the same name is already in the PDF folder, the
  PDF is skipped with `Skipping <key>: a different ... already exists` and the
  command exits with code 1 after the rest.
- If an old note has no embedded PDF line to replace, `move-pdfs` reports
  `Could not find the embedded PDF in ...` and leaves the note as it is.

If you change the PDF folder later, run `obscat build`: the generated
`[Open PDF](file:///...)` links follow the new folder, while the rest of the
note body stays untouched.
