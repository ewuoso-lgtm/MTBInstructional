# Lesson authoring guide

Create one JSON file per lesson in `data/lessons/`. Use a descriptive filename such as `lesson_002_storyboarding.json`.

## Required structure

- `id`: stable, unique identifier used for progress.
- `title`: learner-facing title.
- `genre`: pathway or genre label.
- `description`: short overview.
- `objectives`: an array of observable learning goals.
- `steps`: ordered objects with unique `id`, `title`, and `instructions`.

## Recommended step fields

- `hint`: a scaffold that nudges thinking without giving away a finished answer.
- `activity`: a short practice task shown on the Practice Activities page.

## Writing guidance

Use clear, welcoming language. Keep one main action per step, make purpose and audience explicit, and include accessible alternatives where an activity depends on a particular medium. Ensure model work is rights-cleared and anonymized. Do not put secrets or identifiable learner data in lesson files.

Validate JSON before committing and update the relevant genre, glossary, or exemplar data when a lesson introduces new terms or models.
