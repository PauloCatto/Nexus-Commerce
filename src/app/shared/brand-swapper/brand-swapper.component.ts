import { Component, DestroyRef, inject, ElementRef, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ThemeService } from '../../services/theme.service';
import { ThemePreset } from '../../interfaces';

import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-brand-swapper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brand-swapper.component.html',
  styleUrls: ['./brand-swapper.component.scss'],
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(20px) scale(0.95)', opacity: 0 }),
        animate('300ms cubic-bezier(0.16, 1, 0.3, 1)', style({ transform: 'translateY(0) scale(1)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ transform: 'translateY(20px) scale(0.95)', opacity: 0 }))
      ])
    ])
  ]
})

export class BrandSwapperComponent implements OnInit {
  private themeService = inject(ThemeService);
  private elementRef = inject(ElementRef);
  private destroyRef = inject(DestroyRef);

  isOpen = false;
  presets = this.themeService.getPresets();
  currentTheme = 'midnight';
  currentFont = 'modern';
  currentStyle: 'minimal' | 'glass' | 'bold' = 'glass';

  private fontMap: { [key: string]: string } = {
    'modern': "'Outfit', sans-serif",
    'elegant': "'Playfair Display', serif",
    'technical': "'JetBrains Mono', monospace"
  };

  ngOnInit() {
    this.themeService.currentTheme$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (theme) => this.currentTheme = theme || 'midnight',
      error: (err) => console.error('Theme stream error:', err)
    });

    this.themeService.currentFont$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (font) => {
        const key = Object.keys(this.fontMap).find(k => this.fontMap[k] === font);
        if (key) this.currentFont = key;
      },
      error: (err) => console.error('Font stream error:', err)
    });

    this.themeService.currentStyle$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (style) => {
        if (style) this.currentStyle = style;
      },
      error: (err) => console.error('Style stream error:', err)
    });
  }

  togglePanel() {
    this.isOpen = !this.isOpen;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.isOpen && !this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }

  setTheme(name: string) {
    this.themeService.setTheme(name);
  }

  setFont(key: string) {
    this.currentFont = key;
    this.themeService.setFont(this.fontMap[key]);
  }

  setStyle(style: 'minimal' | 'glass' | 'bold') {
    this.currentStyle = style;
    this.themeService.setStyle(style);
  }

}

