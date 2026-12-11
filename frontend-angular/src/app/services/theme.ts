import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Theme {
  dark = signal(this.readSaved());

  constructor() {
    this.apply();
  }

  toggle() {
    this.dark.update((value) => !value);
    this.apply();
  }

  private readSaved(): boolean {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  }

  private apply() {
    const isDark = this.dark();
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      return;
    }
  }
}