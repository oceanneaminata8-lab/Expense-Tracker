import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ExpenseItem {
  id: number;
  date: string;
  entity: string;
  category: string;
  paymentMethod: string;
  amount: number;
}

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses.html'
})
export class ExpensesComponent {
  expensesList: ExpenseItem[] = [
    { id: 1, date: '2026-05-25', entity: 'Supermarket Dinner', category: 'Food', paymentMethod: 'Cash', amount: 5000 },
    { id: 2, date: '2026-05-21', entity: 'Office Power Bill', category: 'Bills', paymentMethod: 'Mobile Money', amount: 14500 }
  ];

  showModal: boolean = false;
  isEditing: boolean = false;
  editingId: number | null = null;

  amount: number = 0;
  category: string = 'Food'; // Default predefined category
  date: string = new Date().toISOString().substring(0, 10);
  description: string = '';
  paymentMethod: string = 'Cash';

  // Predefined Outflow Categories matching your exact specifications
  categories: string[] = ['Food', 'Transport', 'Rent', 'Bills', 'Entertainment'];
  paymentMethods: string[] = ['Cash', 'Bank Transfer', 'Mobile Money', 'Credit Card'];

  get totalExpenses(): number {
    return this.expensesList.reduce((acc, curr) => acc + curr.amount, 0);
  }

  openAddModal() {
    this.isEditing = false;
    this.editingId = null;
    this.amount = 0;
    this.category = 'Food';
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
      const index = this.expensesList.findIndex(item => item.id === this.editingId);
      if (index !== -1) {
        this.expensesList[index] = {
          id: this.editingId,
          date: this.date,
          entity: this.description,
          category: this.category,
          paymentMethod: this.paymentMethod,
          amount: this.amount
        };
      }
    } else {
      const newExpense: ExpenseItem = {
        id: Date.now(),
        date: this.date,
        entity: this.description,
        category: this.category,
        paymentMethod: this.paymentMethod,
        amount: this.amount
      };
      this.expensesList.unshift(newExpense);
    }
    this.showModal = false;
  }

  onEditItem(item: ExpenseItem) {
    this.isEditing = true;
    this.editingId = item.id;
    this.amount = item.amount;
    this.category = item.category;
    this.date = item.date;
    this.description = item.entity;
    this.paymentMethod = item.paymentMethod;
    this.showModal = true;
  }

  onDeleteItem(id: number) {
    if (confirm('Are you sure you want to remove this transaction entry?')) {
      this.expensesList = this.expensesList.filter(item => item.id !== id);
    }
  }
}