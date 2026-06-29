# Flarum Composer Post Preview

A Flarum extension that adds a toggleable inline Markdown preview button to the post composer, allowing users to see their content formatted exactly as it will appear in the UI before posting (including rendered HTML styles, Markdown, and images).

## Features

- **Toggleable Inline Preview:** Adds an eye icon toggle button to the post composer controls next to the Post submit button.
- **Accurate Rendering:** Uses Flarum's native `ComposerPostPreview` component to render the Markdown content identically to a posted stream item.
- **Auto-sizing & Synchronization:** Dynamically adjusts to match the editor height on mobile, desktop, minimized, and fullscreen views, and preserves resize drag adjustments.
- **Clean Transitions:** Hides the editor textarea and formatting toolbar when the preview mode is active, preventing layout clutter.

## Installation

Because this package is hosted on a custom VCS repository rather than the public Packagist directory, follow these steps to add it to your Flarum installation:

### 1. Register the VCS Repository
Add the repository to your Flarum root `composer.json`:

```json
"repositories": [
    {
        "type": "vcs",
        "url": "https://github.com/hadealahmad/flarum-composer-preview.git"
    }
]
```

### 2. Require the Package
Run the following composer require command to install the extension:

```bash
composer require hadi/flarum-composer-preview:^1.0
```

### 3. Enable the Extension
Enable the extension via your Flarum Admin Dashboard or using the Flarum CLI:

```bash
php flarum extension:enable hadi-composer-preview
```

### 4. Clear Flarum Cache
Clear your system cache to compile the frontend assets:

```bash
php flarum cache:clear
```

## License

This project is licensed under the [MIT License](LICENSE).
