# Alfresco Content App - Dark Mode Extension

A clean, professional dark mode extension for Alfresco Content App (ACA) with a simple toggle button.

## ✨ Features

- 🌓 **One-click toggle** between light and dark themes
- 💾 **Persistent preference** - remembers your choice via localStorage
- 🎨 **Full theme coverage** - all ADF components properly styled
- 🌍 **Multi-language support** - 16 languages included
- 🔌 **Fully modular** - easy to install and remove
- ⚡ **Zero dependencies** - uses only ADF and Material components
- � **Clean implementation** - overrides CSS variables instead of individual selectors
- � **Fixed position toggle** - accessible button at bottom-left of screen

## 📋 Requirements

- Alfresco Content App v7.3.0 or higher
- Alfresco Development Framework (ADF) v8.4.0 or higher
- Angular v19.x

## 🚀 Installation

This extension is already part of your workspace. To use it:

1. Import the dark theme styles in your main `styles.scss`:

```scss
@import '../projects/dark-mode/src/lib/ui/dark-theme.scss';
```

2. Register the extension in your app configuration (usually in `main.ts` or `app.config.ts`):

```typescript
import { provideDarkModeExtension } from '@alfresco/aca-dark-mode';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideDarkModeExtension()
  ]
};
```

3. Build the extension:

```bash
nx build dark-mode
```

## How It Works

- **Component**: `DarkModeComponent` renders an icon button in the header
- **Theme Switching**: Toggles the `.dark-theme` class on `document.body`
- **Persistence**: Stores preference in `localStorage` with key `aca-theme-preference`
- **Icons**: Uses Material icons `dark_mode` (for light mode) and `light_mode` (for dark mode)

## Files Structure

```
dark-mode/
├── src/
│   ├── lib/
│   │   ├── dark-mode/          # Component
│   │   ├── ui/                 # Theming
│   │   │   ├── dark-theme.scss
│   │   │   └── variables/
│   │   │       └── dark-variables.scss
│   │   └── dark-mode.module.ts
│   └── index.ts
└── assets/
    ├── dark-mode.json          # Extension configuration
    └── i18n/
        └── en.json             # Translations
```

## Customization

### Modify Theme Colors

Edit `src/lib/ui/variables/dark-variables.scss` to customize dark theme colors.

### Change Button Position

Edit `assets/dark-mode.json` and modify the `order` property in the header section.

### Add More Languages

Create new translation files in `assets/i18n/` (e.g., `it.json`, `fr.json`).

## License

MIT

