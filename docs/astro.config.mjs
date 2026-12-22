// @ts-check
// The shared max-models docs setup (@max-models/maxpages): served at
// https://max-models.github.io/obsidian-article-catalogue/, with the API reference and a link check.
import { defineDocs } from '@max-models/maxpages';

export default defineDocs({
	repo: 'obsidian-article-catalogue',
	title: 'obsidian-article-catalogue',
	description: 'Generate an Obsidian article catalogue from your BibTeX file.',
	pythonPackage: 'obscat',
	nav: [
		{ label: 'Getting started', link: '/getting-started/installation/' },
		{ label: 'Usage', link: '/usage/catalogue/' },
		{ label: 'Development', link: '/development/docs/' },
		{ label: 'API', link: '/api/obscat/', section: '/api/' },
	],
	sidebar: [
		{
			label: 'Getting started',
			items: [
				{ label: 'Installation', slug: 'getting-started/installation' },
				{ label: 'Quickstart', slug: 'getting-started/quickstart' },
			],
		},
		{
			label: 'Usage',
			items: [
				{ label: 'Catalogue and notes', slug: 'usage/catalogue' },
				{ label: 'Adding articles', slug: 'usage/adding-articles' },
				{ label: 'Previews and PDFs', slug: 'usage/previews-and-pdfs' },
				{ label: 'BibTeX warnings', slug: 'usage/bib-warnings' },
			],
		},
		{
			label: 'Development',
			items: [{ label: 'Building the docs', slug: 'development/docs' }],
		},
	],
});
