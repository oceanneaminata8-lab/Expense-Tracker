import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './welcome.html',
  styleUrls: ['./welcome.scss']
})
export class WelcomeComponent {
  @Output() onNavigate = new EventEmitter<'login' | 'register' | 'dashboard'>();

  isDemoLoading = false;
  demoError = '';

  constructor(private authService: AuthService) {}

  features = [
    {
      icon: 'account_balance_wallet',
      title: 'Smart Budgeting',
      description: 'Set monthly limits and track your spending habits with ease.'
    },
    {
      icon: 'analytics',
      title: 'Detailed Insights',
      description: 'Visualize your financial growth with beautiful charts and reports.'
    },
    {
      icon: 'security',
      title: 'Secure & Private',
      description: 'Your data is encrypted and stored securely, accessible only by you.'
    }
  ];

  navigate(screen: 'login' | 'register') {
    this.onNavigate.emit(screen);
  }

  viewDemo(): void {
    if (this.isDemoLoading) {
      return;
    }

    this.isDemoLoading = true;
    this.demoError = '';

    this.authService.login('demo@fintrack.pro', 'Demo@1234').subscribe({
      next: () => {
        this.isDemoLoading = false;
        this.onNavigate.emit('dashboard');
      },
      error: (error) => {
        this.isDemoLoading = false;
        this.demoError =
          error.error?.detail ||
          error.error?.message ||
          'The demo could not be opened. Please try again.';
      }
    });
  }
}
