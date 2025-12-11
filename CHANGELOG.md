# Changelog

All notable changes to the Alfresco Content App Dark Mode Extension will be documented in this file.

## [1.0.0] - 2025-12-11

### Added
- 🎉 Initial release
- Dark mode toggle button with moon/sun icons
- Complete dark theme for all ADF components
- CSS variable override strategy for clean, maintainable theming
- LocalStorage persistence for theme preference
- 16 language translations (en, it, es, fr, de, ja, zh-CN, ru, pt-BR, nl, pl, sv, da, fi, cs, ar)
- Fixed position button at bottom-left
- Smooth icon rotation animation on toggle
- Modern Sass syntax (no deprecation warnings)
- Fully self-contained extension (only requires extensions.module.ts modification)

### Technical Details
- Uses `provideExtensions` and `provideTranslations` patterns
- Overrides ~90 CSS variables instead of targeting individual components
- Material Design dark theme integration
- Native HTML tooltip for consistency with ACA
- Standalone Angular component architecture
