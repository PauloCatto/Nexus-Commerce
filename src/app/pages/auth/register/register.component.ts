import { ChangeDetectorRef, Component, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private ns = inject(NotificationService);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  registerData = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  };

  errorMessage: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  async onSubmit() {
    if (this.registerData.password !== this.registerData.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (this.registerData.password.length < 6) {
      this.errorMessage = 'Password should be at least 6 characters.';
      this.ns.show(this.errorMessage, 'error');
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    
    try {
      await this.authService.register(
        this.registerData.email,
        this.registerData.password,
        this.registerData.fullName
      );
      this.zone.run(() => {
        this.router.navigate(['/']);
      });
    } catch (error: any) {
      this.zone.run(() => {
        console.error('Registration error:', error);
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
