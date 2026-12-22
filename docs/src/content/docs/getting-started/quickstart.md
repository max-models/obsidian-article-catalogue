---
title: Quickstart
description: Configure a vault, build a catalogue from a small bibliography and look at a note.
---

This walkthrough uses an invented fixture entry, so every command works
without a network connection or real bibliography data. Put the files under
your home directory in the paths that suit your vault.

## 1. Tell obscat where things live

Create the bibliography and the articles folder in your vault:

```bash
mkdir -p ~/Obsidian/MyVault/media/articles
cat > ~/Obsidian/MyVault/media/articles/references.bib <<'EOF'
@article{smith2024fixture,
  title = {A Fixture Article for the Documentation},
  author = {Smith, Alex and Doe, Jordan},
  journal = {Journal of Example Results},
  year = {2024},
  month = mar,
  doi = {10.0000/example.fixture},
}
EOF
```

Point `obscat` at the two paths. This only needs to be done once; the settings
are stored in the user config folder:

```bash
obscat config \
  -b ~/Obsidian/MyVault/media/articles/references.bib \
  -a ~/Obsidian/MyVault/media/articles
```

Print the current settings at any time:

```bash
obscat config
```

```
config file:     /home/you/.config/obscat/config.yml
bib file:        /home/you/Obsidian/MyVault/media/articles/references.bib
articles folder: /home/you/Obsidian/MyVault/media/articles
PDF folder:      (in the vault)
```

## 2. Build the catalogue

```bash
obscat build
```

```
Wrote 1 notes to /home/you/Obsidian/MyVault/media/articles
1 articles have no PDF, see Articles.base
```

The build created a folder for the entry, a note `@smith2024fixture.md`, the
BibTeX entry `smith2024fixture.bib`, and `Articles.base` in the articles
folder. The note starts like this:

````markdown
---
title: A Fixture Article for the Documentation
aliases:
- A Fixture Article for the Documentation
authors:
- '[[Alex Smith]]'
- '[[Jordan Doe]]'
year: 2024
month: 3
journal: Journal of Example Results
doi: 10.0000/example.fixture
url: https://doi.org/10.0000/example.fixture
citekey: smith2024fixture
type: article
has_pdf: false
---
# A Fixture Article for the Documentation

## Notes

## Summary

![[smith2024fixture.pdf.jpg]]

## Full pdf

![[smith2024fixture.pdf]]

## Citation

```cpp
@article{smith2024fixture,
    author = "Smith, Alex and Doe, Jordan",
    title = "A Fixture Article for the Documentation",
    journal = "Journal of Example Results",
    year = "2024",
    month = "March",
    doi = "10.0000/example.fixture"
}
```
````

Write your notes in the `## Notes` section and add properties of your own if
you like. Rebuilding later keeps them.

## 3. Add a PDF

With a PDF at `~/Downloads/paper.pdf`, either give its BibTeX entry yourself:

```bash
obscat add ~/Downloads/paper.pdf --bibtex entry.bib
```

or let `obscat` find a DOI or arXiv id in the PDF and fetch the entry from
doi.org or arXiv.org:

```bash
obscat add ~/Downloads/paper.pdf
```

`add` appends the entry to the `.bib` file, copies the PDF into the article
folder, rebuilds the catalogue and renders its preview collage.

## 4. Keep previews and PDFs up to date

```bash
obscat images                # render previews for PDFs without one
obscat images --overwrite    # re-render every preview
```

A preview is the first 16 pages of the PDF in a 4-column collage, about
0.5 MB at the default 50 dpi. To keep large PDFs out of the vault, configure a
folder outside it and move existing PDFs there:

```bash
obscat config -p ~/Nextcloud/Papers
obscat move-pdfs
```

The notes then link to the PDFs in that folder, and the previews stay in the
vault. See [Previews and PDFs](/obsidian-article-catalogue/usage/previews-and-pdfs/)
for the details.
