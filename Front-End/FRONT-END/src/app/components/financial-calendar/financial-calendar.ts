import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CalendarEvent {
  id: string;
  title: string;
  type: 'Income' | 'Bill' | 'Expense';
  amount: number;
  date: string; // Format: YYYY-MM-DD
}

interface CalendarDay {
  dateString: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  events: CalendarEvent[];
}

@Component({
  selector: 'app-financial-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './financial-calendar.html'
})
export class FinancialCalendarComponent implements OnInit {
  
  // Active viewing context properties
  currentYear: number = 2026;
  currentMonth: number = 4; // May (0-indexed base mapping)
  monthNames: string[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Master Financial Event Dataset
  financialEvents: CalendarEvent[] = [
    { id: 'E-01', title: 'Salary Payout', type: 'Income', amount: 650000, date: '2026-05-01' },
    { id: 'E-02', title: 'Office Rent Due', type: 'Bill', amount: 150000, date: '2026-05-05' },
    { id: 'E-03', title: 'Supermarket Stock', type: 'Expense', amount: 45000, date: '2026-05-12' },
    { id: 'E-04', title: 'Cloud Server hosting', type: 'Bill', amount: 25000, date: '2026-05-15' },
    { id: 'E-05', title: 'Consulting Retainer', type: 'Income', amount: 200000, date: '2026-05-20' },
    { id: 'E-06', title: 'Fuel & Transport', type: 'Expense', amount: 15000, date: '2026-05-25' },
    { id: 'E-07', title: 'Electricity Utility', type: 'Bill', amount: 35000, date: '2026-05-28' },
  ];

  daysGrid: CalendarDay[] = [];

  ngOnInit() {
    this.generateCalendarGrid();
  }

  generateCalendarGrid() {
    this.daysGrid = [];
    
    // Get first day of the month and total days
    const firstDayIndex = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const totalDaysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    
    // Get total days of previous month to populate padding cells
    const totalDaysInPrevMonth = new Date(this.currentYear, this.currentMonth, 0).getDate();

    // 1. Populate Leading Padding Days from the previous month
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = totalDaysInPrevMonth - i;
      const prevMonthStr = String(this.currentMonth === 0 ? 12 : this.currentMonth).padStart(2, '0');
      const yearStr = String(this.currentMonth === 0 ? this.currentYear - 1 : this.currentYear);
      const dateStr = `${yearStr}-${prevMonthStr}-${String(dayNum).padStart(2, '0')}`;

      this.daysGrid.push({
        dateString: dateStr,
        dayNumber: dayNum,
        isCurrentMonth: false,
        events: this.findEventsForDate(dateStr)
      });
    }

    // 2. Populate Active Current Month Days
    for (let i = 1; i <= totalDaysInMonth; i++) {
      const monthStr = String(this.currentMonth + 1).padStart(2, '0');
      const dateStr = `${this.currentYear}-${monthStr}-${String(i).padStart(2, '0')}`;

      this.daysGrid.push({
        dateString: dateStr,
        dayNumber: i,
        isCurrentMonth: true,
        events: this.findEventsForDate(dateStr)
      });
    }

    // 3. Populate Trailing Padding Days for a complete 6-row layout (42 cells)
    const totalCellsUsed = this.daysGrid.length;
    const remainingCells = 42 - totalCellsUsed;
    for (let i = 1; i <= remainingCells; i++) {
      const nextMonthStr = String(this.currentMonth === 11 ? 1 : this.currentMonth + 2).padStart(2, '0');
      const yearStr = String(this.currentMonth === 11 ? this.currentYear + 1 : this.currentYear);
      const dateStr = `${yearStr}-${nextMonthStr}-${String(i).padStart(2, '0')}`;

      this.daysGrid.push({
        dateString: dateStr,
        dayNumber: i,
        isCurrentMonth: false,
        events: this.findEventsForDate(dateStr)
      });
    }
  }

  findEventsForDate(dateStr: string): CalendarEvent[] {
    return this.financialEvents.filter(event => event.date === dateStr);
  }

  // Navigation commands to cycle across month blocks
  changeMonth(direction: number) {
    this.currentMonth += direction;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.generateCalendarGrid();
  }
}