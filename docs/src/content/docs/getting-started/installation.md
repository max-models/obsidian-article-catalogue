---
title: Installation
description: Install obscat and check that the command works.
---

The package needs Python 3.10 or newer. Install it into a project or an
environment with [uv](https://docs.astral.sh/uv/):

```bash
uv add "obsidian-article-catalogue @ git+https://github.com/max-models/obsidian-article-catalogue"
```

or, into the environment that is already active:

```bash
uv pip install "git+https://github.com/max-models/obsidian-article-catalogue"
```

This installs the `obscat` command and the `obscat` Python package.

## Check the installation

```bash
obscat --help
obscat --version
```

`obscat --help` lists the five commands, and `obscat --version` prints the
installed version.

## From a clone

For development, clone the repository and install the development extras:

```bash
git clone https://github.com/max-models/obsidian-article-catalogue.git
cd obsidian-article-catalogue
uv sync --extra dev
uv run pytest
```

To build the documentation site as well, install the docs extra and the npm
packages in `docs/`:

```bash
uv sync --extra docs
cd docs
npm ci
npm run build
```

## Commands at a glance

| Command | What it does |
|---|---|
| `obscat config` | Show or set the `.bib` file, articles folder and optional PDF folder. |
| `obscat build` | Create or update one note per `.bib` entry. |
| `obscat add PDF` | Fetch a BibTeX entry, store a PDF and update the catalogue. |
| `obscat images` | Render the preview image of every PDF. |
| `obscat move-pdfs` | Move PDFs from the vault to an external PDF folder. |

Continue with the [quickstart](/obsidian-article-catalogue/getting-started/quickstart/).
