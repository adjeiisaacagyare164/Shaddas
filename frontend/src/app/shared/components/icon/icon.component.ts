import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type IconName =
  | 'arrow-up-right'
  | 'bag'
  | 'bolt'
  | 'chat'
  | 'check'
  | 'ghana'
  | 'lock'
  | 'mail'
  | 'package'
  | 'palette'
  | 'phone'
  | 'pin'
  | 'plus'
  | 'search'
  | 'settings'
  | 'shield-check'
  | 'sparkles'
  | 'star'
  | 'tag'
  | 'truck';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      *ngIf="name === 'ghana'; else outlineIcon"
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="6" width="20" height="4" fill="#CE1126"></rect>
      <rect x="2" y="10" width="20" height="4" fill="#FCD116"></rect>
      <rect x="2" y="14" width="20" height="4" fill="#006B3F"></rect>
      <path d="m12 9.1.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" fill="#111"></path>
      <rect x="2" y="6" width="20" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="1"></rect>
    </svg>
    <ng-template #outlineIcon>
      <svg
        [attr.width]="size"
        [attr.height]="size"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <ng-container [ngSwitch]="name">
          <ng-container *ngSwitchCase="'arrow-up-right'">
            <path d="M7 17 17 7"></path>
            <path d="M7 7h10v10"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'bag'">
            <path d="M5 8h14l1 13H4L5 8Z"></path>
            <path d="M9 9V6a3 3 0 0 1 6 0v3"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'bolt'">
            <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'chat'">
            <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2 1-4.5a7.5 7.5 0 1 1 16-5Z"></path>
            <path d="M8 11h.01M12 11h.01M16 11h.01"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'check'">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="m8 12 2.5 2.5L16 9"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'lock'">
            <rect x="4" y="10" width="16" height="11" rx="2"></rect>
            <path d="M8 10V7a4 4 0 1 1 8 0v3"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'mail'">
            <rect x="3" y="5" width="18" height="14" rx="2"></rect>
            <path d="m3 7 9 6 9-6"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'package'">
            <path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z"></path>
            <path d="m3.5 7.5 8.5 4.7 8.5-4.7M12 12.2V21"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'palette'">
            <path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.3-3h1.3A4.7 4.7 0 0 0 22 10c0-3.9-4.5-7-10-7Z"></path>
            <circle cx="7.5" cy="10" r=".7"></circle>
            <circle cx="10" cy="6.8" r=".7"></circle>
            <circle cx="14.5" cy="7" r=".7"></circle>
          </ng-container>
          <ng-container *ngSwitchCase="'phone'">
            <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-4-2-2 2a14 14 0 0 1-6-6l2-2-2-4Z"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'pin'">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path>
            <circle cx="12" cy="10" r="2.5"></circle>
          </ng-container>
          <ng-container *ngSwitchCase="'plus'">
            <path d="M12 5v14M5 12h14"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'search'">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m16 16 4 4"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'settings'">
            <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"></path>
            <path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 1 1-4 0v-.2a2 2 0 0 0-3.4-1.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a2 2 0 0 0-1.4-3.4h-.3a2 2 0 1 1 0-4h.2a2 2 0 0 0 1.4-3.4l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a2 2 0 0 0 3.4-1.4v-.3a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a2 2 0 0 0 1.4 3.4h.3a2 2 0 1 1 0 4h-.2a2 2 0 0 0-1.4 3.4Z"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'shield-check'">
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"></path>
            <path d="m9 12 2 2 4-4"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'sparkles'">
            <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"></path>
            <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'star'">
            <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"></path>
          </ng-container>
          <ng-container *ngSwitchCase="'tag'">
            <path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0L3 13V4h9l8.6 6.6a2 2 0 0 1 0 2.8Z"></path>
            <circle cx="7.5" cy="8" r="1"></circle>
          </ng-container>
          <ng-container *ngSwitchCase="'truck'">
            <path d="M3 6h11v12H3z"></path>
            <path d="M14 10h4l3 3v5h-7"></path>
            <circle cx="7.5" cy="18" r="2"></circle>
            <circle cx="18" cy="18" r="2"></circle>
          </ng-container>
        </ng-container>
      </svg>
    </ng-template>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      line-height: 0;
      vertical-align: middle;
    }

    svg {
      display: block;
    }
  `]
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
  @Input() size = 24;
}
