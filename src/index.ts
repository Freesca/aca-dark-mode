// Main entry point for the Dark Mode Extension
// This file exports everything needed to use the extension

export * from './lib/dark-mode.module';
export * from './lib/dark-mode/dark-mode.component';

// Note: The dark theme styles are automatically loaded via the extension configuration
// If you need to manually import them in your app, use:
// @import '@alfresco/aca-dark-mode/styles';
