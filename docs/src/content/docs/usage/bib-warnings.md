---
title: BibTeX warnings
description: How malformed BibTeX entries are reported without stopping the build, and what is an error.
---

`obscat` separates problems that make the build impossible from problems that
affect one entry. Missing `.bib` files and unreadable configuration are errors;
BibTeX parser warnings are printed on stderr and the rest of the catalogue is
still built.

## Parsing warnings

Problems that pybtex reports while reading the `.bib` file do not fail the
build. Each one is printed once on stderr as

```
Warning: <file>: <problem>
```

and `obscat build` continues, writes the notes it can and exits with code 0.
The same warnings are printed by the Python API `obscat.catalogue.read_bib`
when you call it directly.

Take this fixture file, with a duplicate `issn` field in one entry:

```bibtex
@article{smith2024fixture,
  title = {A Fixture Article for the Documentation},
  author = {Smith, Alex and Doe, Jordan},
  journal = {Journal of Example Results},
  year = {2024},
  month = mar,
  doi = {10.0000/example.fixture},
  issn = {1234-5678},
  issn = {1234-5678},
}
```

```bash
obscat build -b refs.bib -a articles
```

```
Warning: refs.bib: entry with key smith2024fixture has a duplicate issn field
Wrote 1 notes to articles
1 articles have no PDF, see Articles.base
```

The entry is still catalogued with one of the duplicate values. Fix the
duplicate in the `.bib` file to silence the warning; the next build updates
the note.

A syntax error such as a missing closing brace is also a warning: pybtex
reports the line and keeps what it read, so the entry gets a note with whatever
parsed, for example `Unknown Title`:

```bibtex
@article{good2024fixture,
  title = {A Good Fixture Entry},
  author = {Doe, Jordan},
  journal = {Journal of Example Results},
  year = {2024},
}

@article{broken2024fixture,
  title = {An Entry with a Missing Brace,
  author = {Smith, Alex},
  year = {2024},
}
```

```
Warning: refs.bib: syntax error in line 13: premature end of file
Wrote 2 notes to articles
2 articles have no PDF, see Articles.base
```

Fix the syntax in the `.bib` file and rebuild. Review the warnings on stderr:
they point at entries whose metadata may be incomplete.

## Errors

A missing `.bib` file is an error, not a warning. It raises `ObscatError` in
the Python API, and the command line prints the error and exits with code 1
without writing any notes:

```bash
obscat build -b no-such-file.bib -a articles
```

```
obscat: error: BibTeX file no-such-file.bib does not exist
```

Other input errors are reported the same way, for example malformed YAML in
the config file, unknown config keys, an add whose DOI is already in the
`.bib` file, or a source option that cannot be fetched. See
[Adding articles](/obsidian-article-catalogue/usage/adding-articles/) for the
errors of `obscat add`.

## Empty files

An empty `.bib` file is valid: `obscat build` writes no notes, still creates
`Articles.base`, and exits with code 0.

```
Wrote 0 notes to articles
```

An empty articles folder works the same way for `obscat images`, which prints
`Rendered 0 previews`. An articles folder that does not exist is an error for
`images`.

## A fixture example in Python

`read_bib` returns the parsed entries as a dictionary. Warnings go to stderr,
so you can capture them with `contextlib.redirect_stderr` in a script or test:

```python
import contextlib
import io

from obscat.catalogue import read_bib

stderr = io.StringIO()
with contextlib.redirect_stderr(stderr):
    entries = read_bib("refs.bib")

print(list(entries))
print(stderr.getvalue())
```

```
['smith2024fixture']
Warning: refs.bib: entry with key smith2024fixture has a duplicate issn field
```

The examples above use invented entries; replace them with your own
bibliography when trying it on a vault.
