import { NgModule, Provider } from '@angular/core';
import { provideExtensionConfig, provideExtensions } from '@alfresco/adf-extensions';
import { provideTranslations } from '@alfresco/adf-core';
import { DarkModeComponent } from './dark-mode/dark-mode.component';

export function provideDarkModeExtension(): Provider[] {
  console.log('🌓 provideDarkModeExtension called');
  
  return [
    provideTranslations('dark-mode', 'assets/dark-mode'),
    provideExtensionConfig(['dark-mode.json']),
    provideExtensions({
      components: {
        'dark-mode.components.toggle': DarkModeComponent
      }
    })
  ];
}

/* @deprecated use `provideDarkModeExtension()` provider api instead */
@NgModule({
  providers: [...provideDarkModeExtension()]
})
export class DarkModeModule {}
