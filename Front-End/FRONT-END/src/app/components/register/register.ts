
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
})
export class RegisterComponent {
  @Output() onNavigate = new EventEmitter<void>();
  @Output() onRegisterSuccess = new EventEmitter<void>();
  @Output() onHome = new EventEmitter<void>();

  registerForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.registerForm = this.fb.group({
      fullName:        ['', [Validators.required, Validators.minLength(2)]],
      email:           ['', [Validators.required, Validators.email]],
      password:        ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      currency:        ['USD', [Validators.required]],
      terms:           [false, [Validators.requiredTrue]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    const password        = g.get('password')?.value;
    const confirmPassword = g.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;

      
    }

    this.isLoading      = true;
    this.errorMessage   = '';
    this.successMessage = '';

    const { fullName, email, password, currency } = this.registerForm.value;

    // AuthService sends to http://localhost:8000/api/auth/register
    // and uses the correct field name "full_name" that the backend expects
    this.authService.register({ full_name: fullName, email, password, currency })
      .subscribe({
        next: () => {
          this.isLoading      = false;
          this.successMessage = 'Account created. Opening your dashboard...';
          this.registerForm.reset({ currency: 'USD', terms: false });
          setTimeout(() => this.onRegisterSuccess.emit(), 500);
        },
        error: (error) => {
          this.isLoading    = false;
          this.errorMessage = error.error?.detail || error.error?.message || 'Registration failed. Please try again.';
        }
      });

      
  }
}
