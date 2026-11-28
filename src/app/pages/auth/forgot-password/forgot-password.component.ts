import { ChangeDetectorRef, Component, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent {
  private authService = inject(AuthService);
  private ns = inject(NotificationService);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  email: string = '';
  isSubmitted: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  async onSubmit() {
    if (!this.email || this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    try {
      await this.authService.resetPassword(this.email);
      this.zone.run(() => {
        this.isSubmitted = true;
        this.ns.show('Recovery link sent to your email.', 'success');
      });
    } catch (error: any) {
      this.zone.run(() => {
        console.error('Password reset error:', error);
        const msg = this.authService.getAuthErrorMessage(error);
        this.errorMessage = msg;
        this.ns.show(msg, 'error');
      });
    } finally {
      this.zone.run(() => {
        this.isLoading = false;
        this.cdr.markForCheck();
      });
    }
  }
}
