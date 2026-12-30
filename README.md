# Thushara R. Bandara's homepage

The source of <https://thusharabandara.github.io/homepage/>. It is a Jekyll site that GitHub Pages builds
by itself after every push to `main`. The HTML never needs editing for a content change.

## What to edit

| To change | Edit |
| --- | --- |
| Publications | `_data/publications.yml` |
| Teaching | `_data/teaching.yml` |
| Projects | one file per project in `_projects/` |
| CV page | `_data/cv.yml` |
| About text | `index.md` |
| Photo, email, profile links | `_data/profile.yml` |
| Order or hiding of repositories | `_data/repos.yml` |
| Menu, site address, analytics | `_config.yml` |
| Colours | the first lines after the fonts in `assets/css/main.css` |

## Add a publication

1. Open `_data/publications.yml`. The top of the file has a template to copy.
2. Fill it in. Only `key`, `type`, `title`, `authors`, `venue` and `year` are required.
3. For a picture, put the file in `assets/img/publications/` and write its name in `image`.
   Without a picture, the `badge` text is shown.
4. Publish:

   ```sh
   git pull
   git add -A
   git commit -m "Add new publication"
   git push
   ```

The page groups by year, and creates the BibTeX entry and buttons. Within a year, papers appear in file order.
A small edit can also be made on github.com with the pencil button.

## Use a BibTeX entry from Google Scholar or a publisher

The BIB button shows an entry built from `_data/publications.yml`. To show a copied one instead, copy the entry,
then save it under the paper's `key`:

```sh
pbpaste > assets/bib/bandara2026tits.bib
```

It appears exactly as copied. Delete the file to go back to the automatic entry.

## Add a project

Copy a file in `_projects/`, rename it and edit it. The file name becomes the address. `category` sets the
heading it appears under, `order` its position, `image` a file in `assets/img/projects/`, and `publications`
lists keys from `publications.yml`.

## If a change does not appear

The site usually updates within a few minutes. If it does not, open the **Actions** tab on GitHub. A red cross
usually means a typing mistake in a `.yml` file, often a missing quote or wrong indentation. The previous version
of the site stays online until it is fixed.

## Images and search engines

- Every page asks Google not to index its images (`noimageindex`).
- Images are drawn as CSS backgrounds, which Google does not index. To add one to a page, use
  `{% include image.html src="/assets/img/file.jpg" alt="Description" %}` and not an `<img>` tag or Markdown image.
- Keep all images inside `assets/img/`. The `robots.txt` in the separate `thusharabandara.github.io` repository
  blocks that folder. A `robots.txt` in this repository would have no effect, because search engines
  only read the one at the root of the domain.

## Preview on a Mac (optional)

```sh
brew install ruby@3.3
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle config set --local path vendor
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000/homepage/>. The `export` line is needed once per Terminal window.

## Credits

Design based on [al-folio](https://github.com/alshedivat/al-folio) (MIT). Icons by [Font Awesome](https://fontawesome.com) (CC BY 4.0).
Roboto font under the SIL Open Font License.
