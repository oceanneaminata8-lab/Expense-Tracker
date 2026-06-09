import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { DashboardComponent } from './components/dashboard/dashboard';
import { IncomeComponent } from './components/income/income';
import { ExpensesComponent } from './components/expenses/expenses';
import { TransactionHistoryComponent } from './components/transaction-history/transaction-history';
import { SearchFiltersComponent } from './components/search-filters/search-filters';
import { AccountsComponent } from './components/accounts/accounts';
import { BudgetComponent } from './components/budget/budget';
import { SavingsComponent } from './components/savings/savings';
import { RecurringComponent } from './components/recurring/recurring';
import { CurrencyComponent } from './components/currency/currency';
import { ReportsComponent } from './components/reports/reports';
import { ExportDataComponent } from './components/export-data/export-data';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { NotificationsComponent } from './components/notifications/notifications';
import { FinancialCalendarComponent } from './components/financial-calendar/financial-calendar';

import { WelcomeComponent } from './components/welcome/welcome';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    WelcomeComponent,
    LoginComponent, 
    RegisterComponent, 
    DashboardComponent, 
    IncomeComponent, 
    ExpensesComponent, 
    TransactionHistoryComponent, 
    SearchFiltersComponent, 
    AccountsComponent, 
    BudgetComponent, 
    SavingsComponent, 
    RecurringComponent, 
    CurrencyComponent, 
    ReportsComponent, 
    ExportDataComponent, 
    AdminDashboardComponent, 
    NotificationsComponent, 
    FinancialCalendarComponent
  ],
  templateUrl: './app.html',
})
export class App {
  currentScreen: Screen = 'home';
  isMobileMenuOpen: boolean = false;
  private readonly isBrowser: boolean;
  private readonly screens = new Set<Screen>([
    'home', 'login', 'register', 'dashboard', 'income', 'expenses', 'history',
    'search', 'accounts', 'budget', 'savings', 'recurring', 'currency',
    'reports', 'export', 'admin', 'notifications', 'calendar'
  ]);

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      const initialScreen = (window.location.pathname.replace('/', '') || 'home') as Screen;
      if (this.screens.has(initialScreen)) {
        this.currentScreen = initialScreen;
      }
    }
  }

  navigateTo(screen: Screen) {
    this.currentScreen = screen;
    this.isMobileMenuOpen = false;

    if (this.isBrowser) {
      const path = screen === 'home' ? '/' : `/${screen}`;
      window.history.pushState({}, '', path);
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}

type Screen =
  | 'home'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'income'
  | 'expenses'
  | 'history'
  | 'search'
  | 'accounts'
  | 'budget'
  | 'savings'
  | 'recurring'
  | 'currency'
  | 'reports'
  | 'export'
  | 'admin'
  | 'notifications'
  | 'calendar';
