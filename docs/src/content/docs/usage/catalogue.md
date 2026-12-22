---
title: Catalogue and notes
description: Configuration, the vault layout, the note properties and what a rebuild keeps.
---

`obscat build` reads a BibTeX file and creates or updates one note per entry
in the articles folder of your Obsidian vault.

## Configuration

`obscat` stores three paths:

| Key | Flag | Meaning |
|---|---|---|
| `bib_file_path` | `-b`, `--bib` | The `.bib` file with all entries. |
| `article_folder_path` | `-a`, `--articles` | The articles folder in the vault. |
| `pdf_folder_path` | `-p`, `--pdfs` | Optional folder outside the vault for PDFs. |

Set them with `obscat config`:

```bash
obscat config -b ~/Obsidian/MyVault/media/articles/references.bib \
              -a ~/Obsidian/MyVault/media/articles
obscat config -p ~/Nextcloud/Papers    # optional
```

`obscat config` without flags prints the current settings. Relative paths are
resolved to absolute paths when they are saved.

The config file is chosen in this order:

1. `--config FILE` on the command line,
2. the `OBSCAT_CONFIG` environment variable,
3. the platform user config folder, for example
   `~/.config/obscat/config.yml` on Linux.

Every command also accepts `-b`, `-a` and `-p` to override the configured paths
for that one invocation. A missing required path is a usage error; pass the
flag or set it with `obscat config`.

## The vault layout

```
articles/                   # the articles folder in the vault
├── Articles.base           # Obsidian Base with the article tables
└── <key>/
    ├── @<key>.md           # the note for the article
    ├── <key>.pdf.jpg       # preview collage of the first 16 pages
    ├── <key>.bib           # the BibTeX entry
    └── <key>.html          # link to the article online
```

With a PDF folder outside the vault, the PDF is `<pdfs>/<key>.pdf` instead of
`<articles>/<key>/<key>.pdf`; the preview still lives in the vault.

## What a note contains

The note has YAML properties followed by a Markdown body. Properties that come
from the `.bib` file are updated on every `obscat build`:

`title`, `aliases`, `authors`, `year`, `month`, `journal`, `doi`, `url`,
`citekey`, `type`, `pdf`, `has_pdf`.

The title is an alias, so typing it in Obsidian finds the note. Authors are
`[[First Last]]` links, so an author note collects all of their papers in its
backlinks. LaTeX in titles and names is converted to text, and journal names
come from `journal` or `booktitle` (or `arXiv` for a preprint). Optional
properties whose field is absent are left out.

Everything else is yours and kept on rebuilds:

- the note body,
- your own properties, such as `tags` or `status`,
- your own aliases.

The one exception in the body is the generated `[Open PDF](file:///...)` link
when PDFs live outside the vault: it is updated after you move the PDF folder,
so run `obscat build` afterwards.

Each entry gets a `<key>.bib` with the BibTeX entry and, if the entry has a
`url` or `doi`, a `<key>.html` link to the article online. Both files are only
written when they do not exist yet.

`Articles.base` is an [Obsidian Base](https://obsidian.md/help/bases) with a
table of all articles, a table grouped by journal and a list of the articles
without a PDF. It is only written if it does not exist, so you can change its
views and save your own.

## Rebuilding and migrating

```bash
obscat build
obscat build --full-path    # use full paths in Markdown links
```

`build` reports how many notes it wrote and how many entries have no PDF yet.

An empty `.bib` file is fine: `build` writes `0 notes` and still creates
`Articles.base`. A `.bib` file that does not exist is an error: `obscat`
prints

```
obscat: error: BibTeX file /path/to/references.bib does not exist
```

and exits with code 1 without writing anything.

If your vault still uses the old layout (`article_catalogue.md`,
`Missing articles.md` and `<key>_notes.md`), the first `build` migrates it:
the notes move into the `## Notes` section of `@<key>.md` and the generated
files are removed. Links elsewhere in your vault to the old title-named notes
or to `<key>_notes` then need to point to `[[@key]]` instead.

See [BibTeX warnings](/obsidian-article-catalogue/usage/bib-warnings/) for what
`build` does with problems in the `.bib` file.
