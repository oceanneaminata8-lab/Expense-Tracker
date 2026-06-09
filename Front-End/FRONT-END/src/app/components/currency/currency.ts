import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ExchangeRateMap {
  [key: string]: number;
}

@Component({
  selector: 'app-currency',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './currency.html'
})
export class CurrencyComponent {
  // Active selected global workspace currency
  selectedCurrency: 'FCFA' | 'USD' | 'EUR' = 'FCFA';

  // Fixed conversion calculation scalars relative to 1 FCFA
  // Rates are mapped cleanly for project execution formulas
  exchangeRates: ExchangeRateMap = {
    FCFA: 1,
    USD: 0.0016, // Example: 1 FCFA = $0.0016 USD
    EUR: 0.0015  // Example: 1 FCFA = €0.0015 EUR
  };

  // Sample data simulating internal transaction indexes
  mockExpenses = [
    { id: 1, title: 'Server Cloud Instance Rent', baseAmountFCFA: 30000, category: 'Utilities' },
    { id: 2, title: 'Office Stationery Supplies', baseAmountFCFA: 7500, category: 'Operations' },
    { id: 3, title: 'Coffee Shop Team Sync meetup', baseAmountFCFA: 12000, category: 'Food' }
  ];

  // Helper method to compute local conversions dynamically
  convertAmount(amountInFCFA: number): number {
    const rate = this.exchangeRates[this.selectedCurrency];
    return amountInFCFA * rate;
  }

  // Helper method to resolve localized symbol flags
  getCurrencySymbol(): string {
    if (this.selectedCurrency === 'USD') return '$';
    if (this.selectedCurrency === 'EUR') return '€';
    return 'FCFA';
  }
}