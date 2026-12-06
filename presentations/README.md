# Presentations and learner handouts

One slide deck and one learner handout for each module of the NB News course, for teaching in class and for self-study.

| Module | Slides | Handout |
|---|---|---|
| 1. HTML and CSS basics | [PowerPoint](slides/module-01-html-css-basics.pptx) | [Read](handouts/module-01-html-css-basics.md) · [PDF](handouts/module-01-html-css-basics.pdf) |
| 2. Layout, Bootstrap and multi-page sites | [PowerPoint](slides/module-02-layout-bootstrap-multipage.pptx) | [Read](handouts/module-02-layout-bootstrap-multipage.md) · [PDF](handouts/module-02-layout-bootstrap-multipage.pdf) |
| 3. Forms and JavaScript | [PowerPoint](slides/module-03-forms-javascript.pptx) | [Read](handouts/module-03-forms-javascript.md) · [PDF](handouts/module-03-forms-javascript.pdf) |
| 4. Python | [PowerPoint](slides/module-04-python.pptx) | [Read](handouts/module-04-python.md) · [PDF](handouts/module-04-python.pdf) |
| 5. SQL and databases | [PowerPoint](slides/module-05-sql-databases.pptx) | [Read](handouts/module-05-sql-databases.md) · [PDF](handouts/module-05-sql-databases.pdf) |
| 6. Django (or Flask) | [PowerPoint](slides/module-06-django.pptx) | [Read](handouts/module-06-django.md) · [PDF](handouts/module-06-django.pdf) |

**The decks** follow the lessons in [`curriculum/`](../curriculum/): a title slide, the module roadmap, one divider per day or lesson, key ideas next to code from the class files, the NB News build step, practice, and a recap or checkpoint. Speaker notes are on many slides. They use the Shaji Creative Labs colours and logos, and open in PowerPoint, Keynote and Google Slides.

**The handouts** are for learners to read after class: key ideas with examples from the class files, common mistakes, exercises with answers, and a self-check list.

## Editing

The decks are built from [`source/content.js`](source/content.js) (all the slide text) by [`source/build_decks.js`](source/build_decks.js). To change a slide, edit `content.js` and rebuild:

```
cd presentations/source
npm install
npm run build
```

You can also edit a `.pptx` directly in PowerPoint; just remember that rebuilding overwrites it. The handout PDFs are made from the Markdown files with `python3 build_handouts.py <repository folder> assets` (needs Google Chrome and `pip install markdown`).

## Credits

Course content, class examples and the NB News project by **Shaji Creative Labs** for the Coding for Future program. Claude (an AI assistant from Anthropic) helped organise the material into these slides and handouts.
