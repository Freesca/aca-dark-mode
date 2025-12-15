# Alfresco Content App - Dark Mode Extension

A simple dark mode extension for Alfresco Content App (ACA) with a toggle button.

## Requirements

- Alfresco Content App v7.3.0 or higher
- Alfresco Development Framework (ADF) v8.4.0 or higher
- Angular v19.x

## Installation

1. Copy the repository in the projects/ directory of your Alfresco Content App

2. Register the extension:

Inside the file app/src/app/extensions.module.ts add the provider function:

```typescript
import { provideDarkModeExtension } from '@alfresco/dark-mode';

export function provideApplicationExtensions(): (Provider | EnvironmentProviders)[] {
  return [
    ...provideDarkModeExtension(),
    { provide: PACKAGE_JSON, useValue: packageJson },
    { provide: DEV_MODE_TOKEN, useValue: !environment.production }
  ];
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

