import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface RecurringTransaction {
  id: number;
  title: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  frequency: 'Weekly' | 'Monthly' | 'Yearly';
  nextExecutionDate: string;
  isActive: boolean;
}

@Component({
  selector: 'app-recurring',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recurring.html'
})
export class RecurringComponent {
  // Active Automation Scheduling Directory
  schedules: RecurringTransaction[] = [
    {
      id: 1,
      title: 'Monthly Primary Salary Corporate Deposit',
      type: 'income',
      amount: 450000,
      category: 'Salary',
      frequency: 'Monthly',
      nextExecutionDate: '2026-06-01',
      isActive: true
    },
    {
      id: 2,
      title: 'Apartment Lease Rental Mandate',
      type: 'expense',
      amount: 150000,
      category: 'Rent',
      frequency: 'Monthly',
      nextExecutionDate: '2026-06-05',
      isActive: true
    },
    {
      id: 3,
      title: 'Cloud Infrastructure Developer Subscription',
      type: 'expense',
      amount: 12000,
      category: 'Subscriptions',
      frequency: 'Monthly',
      nextExecutionDate: '2026-05-28',
      isActive: true
    }
  ];

  // Form Binding Properties for creating new automated triggers
  newTitle: string = '';
  newType: 'income' | 'expense' = 'expense';
  newAmount: number | null = null;
  newCategory: string = 'Subscriptions';
  newFrequency: 'Weekly' | 'Monthly' | 'Yearly' = 'Monthly';
  newDate: string = '';

  toggleScheduleStatus(id: number) {
    const schedule = this.schedules.find(s => s.id === id);
    if (schedule) {
      schedule.isActive = !schedule.isActive;
    }
  }

  deleteSchedule(id: number) {
    this.schedules = this.schedules.filter(s => s.id !== id);
  }

  saveRecurringRule() {
    if (!this.newTitle || !this.newAmount || !this.newDate) {
      alert('Please complete all structural mandatory logic parameters.');
      return;
    }

    const newRule: RecurringTransaction = {
      id: Date.now(),
      title: this.newTitle,
      type: this.newType,
      amount: this.newAmount,
      category: this.newCategory,
      frequency: this.newFrequency,
      nextExecutionDate: this.newDate,
      isActive: true
    };

    this.schedules.unshift(newRule);
    this.resetForm();
  }

  private resetForm() {
    this.newTitle = '';
    this.newAmount = null;
    this.newDate = '';
  }
}