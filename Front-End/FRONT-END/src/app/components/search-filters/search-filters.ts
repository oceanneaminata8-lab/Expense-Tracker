import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FinancialTransaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: 'Income' | 'Expense';
  amount: number;
}

@Component({
  selector: 'app-search-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-filters.html'
})
export class SearchFiltersComponent implements OnInit {
  
  // Master Database Source Array
  masterTransactions: FinancialTransaction[] = [
    { id: 'TX-101', date: '2026-05-12', description: 'Freelance Web Design Deliverable', category: 'Development', type: 'Income', amount: 450000 },
    { id: 'TX-102', date: '2026-05-14', description: 'Office Chair Restock', category: 'Equipment', type: 'Expense', amount: 85000 },
    { id: 'TX-103', date: '2026-04-20', description: 'E-Commerce Cloud Server Instance', category: 'Utilities', type: 'Expense', amount: 35000 },
    { id: 'TX-104', date: '2026-04-22', description: 'Consulting Retainer Bonus', category: 'Consulting', type: 'Income', amount: 600000 },
    { id: 'TX-105', date: '2026-03-05', description: 'Supermarket Grocery Delivery', category: 'Food', type: 'Expense', amount: 42000 },
    { id: 'TX-106', date: '2026-03-18', description: 'SaaS Automation Subscription', category: 'Utilities', type: 'Expense', amount: 15000 }
  ];

  // Runtime structural reference lists for dropdown populations
  categories: string[] = ['All Categories', 'Development', 'Equipment', 'Utilities', 'Consulting', 'Food'];

  // Reactive Bound Filter Model Parameters
  searchQuery: string = '';
  selectedMonth: string = 'All'; // Standard formatting structure: 'YYYY-MM' or 'All'
  selectedCategory: string = 'All Categories';
  minAmount: number | null = null;
  maxAmount: number | null = null;

  // Destination array containing records matching current constraints
  filteredTransactions: FinancialTransaction[] = [];

  ngOnInit() {
    this.applyActiveFilters(); // Initialize collection view on render lifecycle hook
  }

  // Core Filtering Engine
  applyActiveFilters() {
    this.filteredTransactions = this.masterTransactions.filter(tx => {
      
      // 1. Keyword search text verification mapping matching description strings
      const matchesSearch = tx.description.toLowerCase().includes(this.searchQuery.toLowerCase()) || 
                            tx.id.toLowerCase().includes(this.searchQuery.toLowerCase());
      
      // 2. Temporal month validation criteria match
      const matchesMonth = this.selectedMonth === 'All' ? true : tx.date.startsWith(this.selectedMonth);
      
      // 3. Category classification filter match
      const matchesCategory = this.selectedCategory === 'All Categories' ? true : tx.category === this.selectedCategory;
      
      // 4. Value ranges lower floor validation criteria constraint rule boundary
      const matchesMinAmount = this.minAmount === null ? true : tx.amount >= this.minAmount;
      
      // 5. Value ranges upper ceiling validation criteria constraint rule boundary
      const matchesMaxAmount = this.maxAmount === null ? true : tx.amount <= this.maxAmount;

      return matchesSearch && matchesMonth && matchesCategory && matchesMinAmount && matchesMaxAmount;
    });
  }

  // Helper method to completely reset parameters back to pristine defaults
  clearAllFilters() {
    this.searchQuery = '';
    this.selectedMonth = 'All';
    this.selectedCategory = 'All Categories';
    this.minAmount = null;
    this.maxAmount = null;
    this.applyActiveFilters();
  }
}