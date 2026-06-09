import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FinancialAccount {
  id: number;
  name: string;
  type: 'Cash' | 'Bank' | 'Mobile Money' | 'Credit Card';
  institution: string;
  balance: number;
  accountNumber?: string;
  colorClass: string;
}

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './accounts.html'
})
export class AccountsComponent {
  // Financial Repository Portfolio
  accountsList: FinancialAccount[] = [
    {
      id: 1,
      name: 'Physical Wallet Cache',
      type: 'Cash',
      institution: 'Liquid Assets',
      balance: 45000,
      colorClass: 'border-emerald-500 bg-emerald-50/40 text-emerald-700'
    },
    {
      id: 2,
      name: 'Primary Checking Ledger',
      type: 'Bank',
      institution: 'Societe Generale',
      balance: 1250000,
      accountNumber: '•••• 4829',
      colorClass: 'border-blue-500 bg-blue-50/40 text-blue-700'
    },
    {
      id: 3,
      name: 'Daily Mobile Wallet',
      type: 'Mobile Money',
      institution: 'MTN MoMo / Orange',
      balance: 185000,
      accountNumber: '+237 6xx xxx xxx',
      colorClass: 'border-amber-500 bg-amber-50/40 text-amber-800'
    },
    {
      id: 4,
      name: 'International Travel Card',
      type: 'Credit Card',
      institution: 'UBA Visa Card',
      balance: -75000, // Negative reflects current credit liability usage
      accountNumber: '•••• 9104',
      colorClass: 'border-purple-500 bg-purple-50/40 text-purple-700'
    }
  ];

  // Modal / Form input model bindings
  newName: string = '';
  newType: 'Cash' | 'Bank' | 'Mobile Money' | 'Credit Card' = 'Bank';
  newInstitution: string = '';
  newBalance: number | null = null;
  newNumber: string = '';

  // Internal calculations parameters
  get consolidatedNetWorth(): number {
    return this.accountsList.reduce((sum, current) => sum + current.balance, 0);
  }

  createNewAccount() {
    if (!this.newName || !this.newInstitution || this.newBalance === null) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    // Assign color layouts automatically based on standard parameters
    let computedColor = 'border-slate-500 bg-slate-50 text-slate-700';
    if (this.newType === 'Cash') computedColor = 'border-emerald-500 bg-emerald-50/40 text-emerald-700';
    if (this.newType === 'Bank') computedColor = 'border-blue-500 bg-blue-50/40 text-blue-700';
    if (this.newType === 'Mobile Money') computedColor = 'border-amber-500 bg-amber-50/40 text-amber-800';
    if (this.newType === 'Credit Card') computedColor = 'border-purple-500 bg-purple-50/40 text-purple-700';

    const newAccount: FinancialAccount = {
      id: Date.now(),
      name: this.newName,
      type: this.newType,
      institution: this.newInstitution,
      balance: this.newBalance,
      accountNumber: this.newNumber ? this.newNumber : undefined,
      colorClass: computedColor
    };

    this.accountsList.push(newAccount);
    this.resetForm();
  }

  private resetForm() {
    this.newName = '';
    this.newInstitution = '';
    this.newBalance = null;
    this.newNumber = '';
  }
}