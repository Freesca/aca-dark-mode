import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Dark Mode Toggle Component
 * 
 * This component provides a toggle button to switch between light and dark themes.
 * The theme preference is persisted in localStorage.
 */
@Component({
  selector: 'aca-dark-mode',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    TranslateModule
  ],
  templateUrl: './dark-mode.component.html',
  styleUrls: [
    './dark-mode.component.scss',
    '../ui/dark-theme.scss'
  ],
  encapsulation: ViewEncapsulation.None
})
export class DarkModeComponent implements OnInit {
  /** Current theme state */
  isDarkMode = false;
  
  /** Local storage key for theme preference */
  private readonly THEME_STORAGE_KEY = 'aca-theme-preference';
  
  ngOnInit(): void {
    // Load saved theme preference
    this.loadThemePreference();
    // Apply the theme on initialization
    this.applyTheme();
  }
  
  /**
   * Toggle between light and dark themes
   */
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    this.saveThemePreference();
  }
  
  /**
   * Apply the current theme to the document body
   */
  private applyTheme(): void {
    const body = document.body;
    
    if (this.isDarkMode) {
      body.classList.add('dark-theme');
    } else {
      body.classList.remove('dark-theme');
    }
    
  }
  
  /**
   * Save theme preference to localStorage
   */
  private saveThemePreference(): void {
    try {
      localStorage.setItem(this.THEME_STORAGE_KEY, this.isDarkMode ? 'dark' : 'light');
    } catch (error) {
      console.warn('Failed to save theme preference to localStorage:', error);
    }
  }
  
  /**
   * Load theme preference from localStorage
   */
  private loadThemePreference(): void {
    try {
      const savedTheme = localStorage.getItem(this.THEME_STORAGE_KEY);
      
      if (savedTheme) {
        this.isDarkMode = savedTheme === 'dark';
      } else {
        // Check for system preference if no saved preference exists
        this.isDarkMode = this.getSystemPreference();
      }
    } catch (error) {
      console.warn('Failed to load theme preference from localStorage:', error);
      this.isDarkMode = this.getSystemPreference();
    }
  }
  
  /**
   * Detect system dark mode preference
   */
  private getSystemPreference(): boolean {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
