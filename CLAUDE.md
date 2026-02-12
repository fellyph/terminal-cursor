# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

Terminal Cursor is a lightweight WordPress plugin that adds a blinking terminal-style cursor to the comment `<textarea>`. It has no build step, no dependencies, and no configuration — just plain PHP, CSS, and JS.

## Architecture

Since `<textarea>` is a replaced element and cannot use `::after` pseudo-elements, the plugin uses a JS-based approach:

1. **`terminal-cursor.php`** — Entry point. Hooks into `wp_enqueue_scripts` and conditionally loads assets only on singular posts/pages with comments open (`is_singular() && comments_open()`).
2. **`js/terminal-cursor.js`** — On `DOMContentLoaded`, wraps the `#comment` textarea in a `.terminal-cursor-wrapper` div, appends a `.terminal-cursor-blink` span, and toggles a `.focused` class on focus/blur. No jQuery.
3. **`css/terminal-cursor.css`** — Styles the wrapper as `position: relative`, positions the cursor absolutely inside it, and defines the `step-end` blink animation. Cursor is only visible when the wrapper has `.focused`.

## Running Locally with WordPress Playground

The quickest way to run and test the plugin — no WordPress install needed:

```bash
npx @wp-playground/cli@latest start
```

Run from the plugin root directory. Playground auto-detects it as a plugin and opens a browser with WordPress + the plugin already activated.

Useful options:

```bash
npx @wp-playground/cli@latest start --wp=6.7 --php=8.3   # Pin WP/PHP versions
npx @wp-playground/cli@latest start --port=9400           # Custom port (default: 9400)
```

## Testing

No automated tests. Manual verification (using Playground or a regular WP install):

1. Start Playground with `npx @wp-playground/cli@latest start` it will run the WordPress instance with the Plugin activated
2. Visit any post with comments enabled and click the comment textarea

## Code Style

- PHP follows WordPress Coding Standards (tabs for indentation, spaces inside parentheses)
- JS uses WordPress-style spacing (`var`, spaces inside parens/braces)
- All assets use the `terminal-cursor` handle/prefix
