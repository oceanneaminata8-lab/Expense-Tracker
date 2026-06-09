import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  @Output() onNavigate = new EventEmitter<void>();
  @Output() onLoginSuccess = new EventEmitter<void>();
  @Output() onHome = new EventEmitter<void>();

  loginForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { email, password } = this.loginForm.value;
    this.authService.login(email, password).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Access granted. Opening your dashboard...';
        setTimeout(() => this.onLoginSuccess.emit(), 350);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.detail ||
          error.error?.message ||
          'Login failed. Please check your details and try again.';
      }
    });
  }

  useDemoAccount(): void {
    this.loginForm.setValue({
      email: 'demo@fintrack.pro',
      password: 'Demo@1234'
    });
    this.onSubmit();
  }
}
