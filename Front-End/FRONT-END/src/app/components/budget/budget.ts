import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface BudgetPlan {
  id: number;
  category: 'Food' | 'Transport' | 'Rent' | 'Bills' | 'Entertainment';
  limitAmount: number;
  spentAmount: number;
  icon: string;
}

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './budget.html'
})
export class BudgetComponent {
  // Master Budget Allocation Array
  budgets: BudgetPlan[] = [
    { id: 1, category: 'Food', limitAmount: 50000, spentAmount: 45000, icon: 'restaurant' },
    { id: 2, category: 'Transport', limitAmount: 20000, spentAmount: 8500, icon: 'directions_car' },
    { id: 3, category: 'Rent', limitAmount: 150000, spentAmount: 150000, icon: 'home' },
    { id: 4, category: 'Bills', limitAmount: 30000, spentAmount: 32000, icon: 'receipt_long' },
    { id: 5, category: 'Entertainment', limitAmount: 25000, spentAmount: 12000, icon: 'theater_comedy' }
  ];

  // Modal control variables
  showEditModal: boolean = false;
  selectedBudget: BudgetPlan | null = null;
  newLimit: number = 0;

  // Helper calculation to get burn rate percentage
  getBurnRate(spent: number, limit: number): number {
    if (limit <= 0) return 0;
    const percentage = (spent / limit) * 100;
    return Math.min(Math.round(percentage), 100);
  }

  // Opens the modification popup modal
  openEditBudget(plan: BudgetPlan) {
    this.selectedBudget = plan;
    this.newLimit = plan.limitAmount;
    this.showEditModal = true;
  }

  // Saves the modified allocation cap
  saveBudgetLimit() {
    if (this.selectedBudget && this.newLimit >= 0) {
      const index = this.budgets.findIndex(b => b.id === this.selectedBudget!.id);
      if (index !== -1) {
        this.budgets[index].limitAmount = this.newLimit;
      }
      this.showEditModal = false;
      this.selectedBudget = null;
    }
  }
}