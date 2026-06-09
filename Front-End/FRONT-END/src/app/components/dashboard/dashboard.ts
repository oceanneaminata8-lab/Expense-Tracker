import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Transaction {
  date: string;
  entity: string;
  icon: string;
  category: string;
  status: 'Completed' | 'Pending';
  amount: number;
  isIncome: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  @Output() onLogout = new EventEmitter<void>();

  // Mock Data mimicking the provided HTML blueprint
  username: string = 'Alex Sterling';
  accountType: string = 'Premium Account';
  
  totalBalance: number = 124592.00;
  monthlyIncome: number = 12400.00;
  monthlyExpenses: number = 4821.50;

  transactions: Transaction[] = [
    { date: 'Oct 24, 2023', entity: 'Apple Store', icon: 'shopping_bag', category: 'ELECTRONICS', status: 'Completed', amount: 1299.00, isIncome: false },
    { date: 'Oct 23, 2023', entity: 'Le Bistro', icon: 'restaurant', category: 'DINING', status: 'Completed', amount: 84.50, isIncome: false },
    { date: 'Oct 22, 2023', entity: 'TechCorp Inc.', icon: 'work', category: 'SALARY', status: 'Completed', amount: 6200.00, isIncome: true },
    { date: 'Oct 21, 2023', entity: 'City Utilities', icon: 'home', category: 'BILLS', status: 'Pending', amount: 145.00, isIncome: false },
    { date: 'Oct 20, 2023', entity: 'Shell Station', icon: 'directions_car', category: 'TRANSPORT', status: 'Completed', amount: 62.30, isIncome: false }
  ];

  triggerLogout() {
    this.onLogout.emit();
  }
}