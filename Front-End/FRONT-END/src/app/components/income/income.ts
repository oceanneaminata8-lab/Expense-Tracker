import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface IncomeStream {
  id: number;
  date: string;
  source: string;
  category: string;
  paymentMethod: string;
  amount: number;
}

@Component({
  selector: 'app-income',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './income.html'
})
export class IncomeComponent {
  incomeTransactions: IncomeStream[] = [
    { id: 1, date: '2026-05-22', source: 'Monthly Base Salary', category: 'Salary', paymentMethod: 'Bank Transfer', amount: 100000 },
    { id: 2, date: '2026-05-24', source: 'Client Project Milestones', category: 'Business', paymentMethod: 'Mobile Money', amount: 25000 }
  ];

  showModal: boolean = false;
  isEditing: boolean = false;
  editingId: number | null = null;

  amount: number = 0;
  category: string = 'Salary'; // Default predefined category
  date: string = new Date().toISOString().substring(0, 10);
  description: string = '';
  paymentMethod: string = 'Cash';

  // Predefined Categories matching your exact specifications
  categories: string[] = ['Salary', 'Business'];
  paymentMethods: string[] = ['Cash', 'Bank Transfer', 'Mobile Money', 'Credit Card'];

  get totalYTD(): number {
    return this.incomeTransactions.reduce((acc, curr) => acc + curr.amount, 0);
  }

  openAddModal() {
    this.isEditing = false;
    this.editingId = null;
    this.amount = 0;
    this.category = 'Salary';
    this.date = new Date().toISOString().substring(0, 10);
    this.description = '';
    this.paymentMethod = 'Cash';
    this.showModal = true;
  }

  saveTransaction() {
    if (this.amount <= 0 || !this.description) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    if (this.isEditing && this.editingId !== null) {
      const index = this.incomeTransactions.findIndex(item => item.id === this.editingId);
      if (index !== -1) {
        this.incomeTransactions[index] = {
          id: this.editingId,
          date: this.date,
          source: this.description,
          category: this.category,
          paymentMethod: this.paymentMethod,
          amount: this.amount
        };
      }
    } else {
      const newIncome: IncomeStream = {
        id: Date.now(),
        date: this.date,
        source: this.description,
        category: this.category,
        paymentMethod: this.paymentMethod,
        amount: this.amount
      };
      this.incomeTransactions.unshift(newIncome);
    }
    this.showModal = false;
  }

  onEditItem(item: IncomeStream) {
    this.isEditing = true;
    this.editingId = item.id;
    this.amount = item.amount;
    this.category = item.category;
    this.date = item.date;
    this.description = item.source;
    this.paymentMethod = item.paymentMethod;
    this.showModal = true;
  }

  onDeleteItem(id: number) {
    if (confirm('Are you sure you want to remove this transaction entry?')) {
      this.incomeTransactions = this.incomeTransactions.filter(item => item.id !== id);
    }
  }
}