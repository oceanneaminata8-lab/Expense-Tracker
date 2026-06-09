import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SavingsGoal {
  id: number;
  goalName: string;
  targetAmount: number;
  savedAmount: number;
  deadlineDate: string;
}

@Component({
  selector: 'app-savings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './savings.html'
})
export class SavingsComponent {
  // Master Savings Target Array
  goalsList: SavingsGoal[] = [
    { id: 1, goalName: 'Buy Core i7 Development Laptop', targetAmount: 500000, savedAmount: 250000, deadlineDate: '2026-12-31' },
    { id: 2, goalName: 'Emergency Reserve Fund', targetAmount: 300000, savedAmount: 90000, deadlineDate: '2026-09-15' }
  ];

  // Modal Control Overlays
  showGoalModal: boolean = false;
  showFundModal: boolean = false;
  selectedGoal: SavingsGoal | null = null;

  // New Goal Input Binding Fields
  goalName: string = '';
  targetAmount: number = 0;
  savedAmount: number = 0;
  deadlineDate: string = '';

  // Capital Top-up Tracking Binding Field
  fundAmount: number = 0;

  getGoalProgress(saved: number, target: number): number {
    if (target <= 0) return 0;
    return Math.min(Math.round((saved / target) * 100), 100);
  }

  openCreateModal() {
    this.goalName = '';
    this.targetAmount = 0;
    this.savedAmount = 0;
    this.deadlineDate = '';
    this.showGoalModal = true;
  }

  saveNewGoal() {
    if (!this.goalName || this.targetAmount <= 0) {
      alert('Please fill out a valid target destination title and amount.');
      return;
    }

    const newGoal: SavingsGoal = {
      id: Date.now(),
      goalName: this.goalName,
      targetAmount: this.targetAmount,
      savedAmount: this.savedAmount,
      deadlineDate: this.deadlineDate || 'No Deadline'
    };

    this.goalsList.push(newGoal);
    this.showGoalModal = false;
  }

  openFundModal(goal: SavingsGoal) {
    this.selectedGoal = goal;
    this.fundAmount = 0;
    this.showFundModal = true;
  }

  submitFunding() {
    if (this.selectedGoal && this.fundAmount > 0) {
      const index = this.goalsList.findIndex(g => g.id === this.selectedGoal!.id);
      if (index !== -1) {
        // Prevent funding exceeding target cap limits
        const target = this.goalsList[index].targetAmount;
        const currentSaved = this.goalsList[index].savedAmount;
        this.goalsList[index].savedAmount = Math.min(currentSaved + this.fundAmount, target);
      }
      this.showFundModal = false;
      this.selectedGoal = null;
    }
  }

  deleteGoal(id: number) {
    if (confirm('Are you sure you want to remove this financial milestone target?')) {
      this.goalsList = this.goalsList.filter(g => g.id !== id);
    }
  }
}