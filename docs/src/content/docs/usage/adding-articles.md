---
title: Adding articles
description: Add a PDF and its BibTeX entry to the catalogue with obscat add.
---

`obscat add` adds a new article to the catalogue in one step. It finds or
fetches the BibTeX entry, appends it to the `.bib` file, stores the PDF,
builds the note and renders its preview.

```bash
obscat add ~/Downloads/paper.pdf
```

## Where the BibTeX entry comes from

The entry is taken from the first of these that you give:

| Option | Meaning |
|---|---|
| `--doi 10.1000/xyz` | Download the BibTeX entry from doi.org. |
| `--arxiv 2101.00001` | Download the BibTeX entry from arXiv. |
| `--bibtex entry.bib` | Read the entry from a file; `--bibtex -` reads standard input. |
| none | Look for a DOI or arXiv id in the PDF, then download the entry. |

`--doi`, `--arxiv` and `--bibtex` are mutually exclusive. Without them,
`obscat` checks the PDF metadata, then the arXiv stamp on the first page, then
any DOI on the first page. If it finds no identifier it stops with

```
obscat: error: Could not find a DOI or arXiv id in /path/paper.pdf; pass --doi, --arxiv or --bibtex
```

## What add writes

1. The entry is appended to the `.bib` file. Its citation key comes from the
   entry or from `--key KEY`.
2. The PDF is copied to `<pdfs>/<key>.pdf` if a PDF folder is configured, or
   to `<articles>/<key>/<key>.pdf` otherwise. Use `--move` to move the PDF
   instead of copying it.
3. Unless you pass `--no-build`, the catalogue is rebuilt and the preview
   collage is rendered.

The command prints the key it added:

```bash
obscat add ~/Downloads/paper.pdf --bibtex entry.bib --key my2024
```

`--no-build` only appends the entry and stores the PDF; run `obscat build`
and `obscat images` yourself afterwards.

## Errors

`obscat add` exits with code 1 and prints `obscat: error: ...` on stderr when:

- the PDF does not exist,
- no identifier can be found and no source option was given,
- the `.bib` file already has an entry with that key,
- the `.bib` file already has an entry with the same DOI under another key
  (case-insensitive),
- the PDF target path already exists, or
- fetching the entry fails (for example a network error).

The `.bib` file and the PDF are not changed when a check fails. `--key`
overrides the key from the fetched entry, so you can add a second copy under
another name if that is what you want.

## The PDF folder

With `-p` or a configured PDF folder, the PDF goes to `<pdfs>/<key>.pdf` and
the note links to it with a `file://` URL and the `pdf` property. Without a
PDF folder, the PDF stays in the vault next to the note. See
[Previews and PDFs](/obsidian-article-catalogue/usage/previews-and-pdfs/).
