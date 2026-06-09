import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CombinedTransaction {
  id: number;
  date: string;
  description: string;
  category: 'Food' | 'Transport' | 'Rent' | 'Bills' | 'Entertainment' | 'Salary' | 'Business';
  paymentMethod: string;
  amount: number;
  type: 'income' | 'expense';
}

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-history.html'
})
export class TransactionHistoryComponent {
  // Master Ledger Data Array
  masterTransactions: CombinedTransaction[] = [
    { id: 1, date: '2026-05-25', description: 'Supermarket Lunch', category: 'Food', paymentMethod: 'Cash', amount: 5000, type: 'expense' },
    { id: 2, date: '2026-05-24', description: 'Client Project Milestones', category: 'Business', paymentMethod: 'Mobile Money', amount: 25000, type: 'income' },
    { id: 3, date: '2026-05-22', description: 'Monthly Base Salary', category: 'Salary', paymentMethod: 'Bank Transfer', amount: 100000, type: 'income' },
    { id: 4, date: '2026-05-21', description: 'Office Power Bill', category: 'Bills', paymentMethod: 'Mobile Money', amount: 14500, type: 'expense' },
    { id: 5, date: '2026-05-18', description: 'Taxi Fare to Client Site', category: 'Transport', paymentMethod: 'Cash', amount: 2500, type: 'expense' },
    { id: 6, date: '2026-05-15', description: 'Office Monthly Rent', category: 'Rent', paymentMethod: 'Bank Transfer', amount: 150000, type: 'expense' },
    { id: 7, date: '2026-05-10', description: 'Cinema & Refreshments', category: 'Entertainment', paymentMethod: 'Credit Card', amount: 7500, type: 'expense' }
  ];

  // Active Filter Values (Two-way data binding targets)
  searchQuery: string = '';
  filterDate: string = '';
  filterCategory: string = 'All';
  filterType: string = 'All'; // 'All' | 'income' | 'expense'
  minAmount: number | null = null;
  maxAmount: number | null = null;

  // Available Filter Dropdown Options
  categoriesList: string[] = ['Food', 'Transport', 'Rent', 'Bills', 'Entertainment', 'Salary', 'Business'];

  // Reactive Computed Filter Filter Engine
  get filteredTransactions(): CombinedTransaction[] {
    return this.masterTransactions.filter(tx => {
      // 1. Search Query Match (Description match)
      const matchesSearch = tx.description.toLowerCase().includes(this.searchQuery.toLowerCase());

      // 2. Exact Date Match
      const matchesDate = !this.filterDate || tx.date === this.filterDate;

      // 3. Category Filter Match
      const matchesCategory = this.filterCategory === 'All' || tx.category === this.filterCategory;

      // 4. Direction flow Type Match (Income vs Expense)
      const matchesType = this.filterType === 'All' || tx.type === this.filterType;

      // 5. Bounds Pricing Range Match
      const matchesMinAmount = this.minAmount === null || tx.amount >= this.minAmount;
      const matchesMaxAmount = this.maxAmount === null || tx.amount <= this.maxAmount;

      return matchesSearch && matchesDate && matchesCategory && matchesType && matchesMinAmount && matchesMaxAmount;
    });
  }

  // Clear tracking values helper
  resetFilters() {
    this.searchQuery = '';
    this.filterDate = '';
    this.filterCategory = 'All';
    this.filterType = 'All';
    this.minAmount = null;
    this.maxAmount = null;
  }
}