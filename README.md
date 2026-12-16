# Pozhil Physics · Class 12

**POZHIL TUITION CENTRE** provides this study and revision website for students preparing for the Tamil Nadu State Board Class 12 Physics public exam.

**[Open the Physics website](https://kalai427.github.io/12th-physics/)**

## Study and practise

| What would you like to do? | Where to start |
| --- | --- |
| Revise a chapter | [Browse all 11 units](https://kalai427.github.io/12th-physics/#chapters) and choose **Study notes** for 2-, 3- and 5-mark answers. |
| Test your understanding | [Start a practice test](https://kalai427.github.io/12th-physics/#practice) and review missed questions. |
| Look up an equation | [Search the formula sheet](https://kalai427.github.io/12th-physics/#formulas) by topic or unit. |
| Prepare with past papers | [Browse public exam papers from 2021 to 2026](https://kalai427.github.io/12th-physics/#papers) for PDFs and worked answers. |
| Revisit a question | [Open saved questions](https://kalai427.github.io/12th-physics/#saved). |

### Keeping your progress

The website saves progress in your browser on the device you use. Return with the same browser profile and website address to continue. Clearing site data can erase your progress. Progress does not automatically sync across devices.

## Run locally

The site uses HTML, CSS and JavaScript. No build step is required. With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/kalai427/12th-physics.git
cd 12th-physics
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/). On Windows, use `py` in place of `python` if needed. Press Ctrl+C to stop the server.

## Maintaining the site

Keep `index.html` at the repository root and preserve the relative paths to PDFs and to diagrams in `plates/`. Before publishing changes, test affected pages on mobile and desktop. Check that answers expand, diagrams load and saved progress survives a refresh. Preserve existing question IDs and browser storage keys.

## Sources and corrections

The study materials draw on Tamil Nadu Higher Secondary Second Year Physics textbooks, Volumes I and II. The [Tamil Nadu Directorate of Government Examinations question bank](https://apply1.tndge.org/dge-notification/questbank) provides original exam papers. The worked answers are study aids from Pozhil Tuition Centre.

To report a correction, [open an issue](https://github.com/kalai427/12th-physics/issues/new) with the unit or exam year, question number and suggested correction.
