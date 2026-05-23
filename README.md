# SQL Questions Navigator

A premium single-page SQL practice dashboard — pure HTML, CSS, and Vanilla JS. No frameworks, no server needed.

## Setup

1. Place all three files in the same folder:
   - `index.html`
   - `style.css`
   - `script.js`

2. *(Optional)* Add your schema images to the same folder:
   - `hospital_schema.png`
   - `northwind_schema.png`

3. Open `index.html` in any modern browser — done!

## Features

- **46 SQL questions** across Hospital and Northwind databases
- **Real-time filtering** by database, difficulty, completion, keyword
- **Mark Done / Undo** — saved to LocalStorage, persists after refresh
- **Personal notes** per question, auto-saved
- **Favorites** (⭐ bookmark any question)
- **Progress bars** — overall, per database, per difficulty
- **Dark / Light theme** toggle (preference saved)
- **Schema viewer** — click "View Schema" to see the DB diagram (add .png files)
- **Export / Import** progress as JSON
- **Reset** all progress
- Fully **responsive** — works on mobile, tablet, desktop

## Question Counts

| Database  | Easy | Medium | Hard | Total |
|-----------|------|--------|------|-------|
| Hospital  | 5    | 26     | 11   | 42    |
| Northwind | 9    | 4      | 2    | 15    |
| **Total** | **14** | **30** | **13** | **57** |

## Schema Images

Place your PNG schema diagrams in the same folder as index.html:
- `hospital_schema.png`
- `northwind_schema.png`

If they aren't found, the modal will show an instruction message.
