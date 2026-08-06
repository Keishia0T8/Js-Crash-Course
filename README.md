# JS Crash Course — Practice Exercises

This repo is a set of 10 JavaScript/DOM practice exercises. Each task lives on
its own branch, off of `main`. `main` only contains this README — check out a
task's branch to see its code.

## Task Index

| # | Branch | Type | Description |
|---|--------|------|-------------|
| 1 | `task-01-temperature-converter` | Node script | Convert between Celsius and Fahrenheit |
| 2 | `task-02-fizzbuzz` | Node script | Classic FizzBuzz, 1–50 |
| 3 | `task-03-palindrome-checker` | Node script | Check if a string is a palindrome |
| 4 | `task-04-number-counter` | Browser page | Increment/decrement/reset counter with color feedback |
| 5 | `task-05-color-changer` | Browser page | Button that cycles preset colors, then random RGB |
| 6 | `task-06-character-word-counter` | Browser page | Live character and word count for a textarea |
| 7 | `task-07-live-clock` | Browser page | Live HH:MM:SS clock |
| 8 | `task-08-todo-list` | Browser page | Add, complete, and delete tasks |
| 9 | `task-09-registration-form` | Browser page | Registration form with client-side validation |
| 10 | `task-10-quote-generator` | Browser page | Random quote generator with a hardcoded quote array |
| 10 (API) | `task-10-quote-generator-api` | Browser page | Same quote generator, fetching a live quote from an API |

## Structure

- **Tasks 1–3** are plain Node scripts. Run them with `node <filename>.js`.
- **Tasks 4–10** are browser pages. Each lives in its own folder containing
  exactly two files: `index.html` (styles inline in a `<style>` tag) and
  `script.js` (linked via `<script src="script.js">`). Open `index.html` in
  a browser to try it out.

## How to explore

```bash
git branch -a              # see all task branches
git checkout task-01-temperature-converter
```
