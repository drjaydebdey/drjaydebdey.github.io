# Personal site

GitHub Pages builds this site from the files here. Every edit or upload you commit is published automatically, usually within a few minutes.

## Publish for the first time

1. Open **Settings > Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. The same page shows the site's address once the first build finishes.

## Change the content

| To change | Do this |
|---|---|
| Name, photo, quote, social links | Edit `_data/profile.yml`. Upload the photo to `assets/images/`. |
| Resume | Edit `_data/resume.yml`. |
| Publications | Edit `_data/publications.yml`. PDFs go in `assets/publications/`. |
| Gallery | Upload photos to `assets/gallery/`. They appear automatically. Captions go in `_data/captions.yml`. |
| Thoughts | Add a file to `_thoughts/`, copying one of the entries there. |
| Poetry | Add a file to `_poetry/`, copying one of the poems there. `lang` is `en`, `hi` or `or` (Odia). Write a vertical bar with a backslash before it. The email line under each poem is `poetry_email` in `_data/profile.yml`. |
| Physics notes | Add a file to `_notes/`, copying `sample-note.md`, or upload a PDF to `assets/notes/`. |
| Colours | Edit the "Colours" block at the top of `assets/css/style.css`. The first set is the light theme and the second is the dark theme. |

To remove something, delete its file. Delete the sample files once you have your own.

## Before you upload

1. Everything in the repository is public, including its history. Leave out your home address, phone number and date of birth.
2. Phone photos can contain the location where they were taken. Remove it before you upload.
3. Resize photos to about 2000 pixels wide so pages load quickly. iPhone HEIC photos must be saved as JPG first.
4. In `.yml` files, keep the spacing at the start of each line. Put text that contains a colon inside "quotes".

## Preview on your computer (optional)

Install Ruby, then run `bundle install` and `bundle exec jekyll serve` in this folder.
