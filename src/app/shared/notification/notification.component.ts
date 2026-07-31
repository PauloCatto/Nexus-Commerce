import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../interfaces';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent implements OnInit {
  notifications: Notification[] = [];
  private ns = inject(NotificationService);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.ns.notifications$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (n) => this.notifications = n || [],
      error: (err) => console.error('Notification stream error:', err)
    });
  }

  remove(id: number) {
    this.ns.remove(id);
  }

  trackById(index: number, n: Notification) {
    return n?.id ?? index;
  }
}
