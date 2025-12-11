# Alfresco Content App - Dark Mode Extension

A simple dark mode extension for Alfresco Content App (ACA) with a toggle button.

## Requirements

- Alfresco Content App v7.3.0 or higher
- Alfresco Development Framework (ADF) v8.4.0 or higher
- Angular v19.x

## Installation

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

