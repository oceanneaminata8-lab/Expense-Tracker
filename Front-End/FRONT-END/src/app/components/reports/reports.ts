import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule, ChartComponent } from 'ng-apexcharts';

export type ChartOptions = {
  series: any;
  chart: any;
  responsive: any;
  labels: any;
  theme: any;
  colors: any;
  dataLabels: any;
  xaxis: any;
  stroke: any;
  title: any;
  legend: any;
};

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './reports.html'
})
export class ReportsComponent {
  @ViewChild('chart') chart!: ChartComponent;
  
  public lineChartOptions: Partial<ChartOptions>; // Income Growth
  public pieChartOptions: Partial<ChartOptions>;  // Expense Categories
  public barChartOptions: Partial<ChartOptions>;  // Monthly Expenses

  constructor() {
    // 📊 1. LINE CHART: Income Growth
    this.lineChartOptions = {
      series: [
        {
          name: "Total Income (FCFA)",
          data: [75000, 85000, 110000, 95000, 125000, 140000]
        }
      ],
      chart: {
        height: 320,
        type: "line",
        zoom: { enabled: false },
        toolbar: { show: false }
      },
      colors: ["#10b981"], // Emerald Green
      stroke: {
        curve: "smooth",
        width: 3
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
      }
    };

    // 🍕 2. PIE CHART: Expense Categories Breakdown
    this.pieChartOptions = {
      series: [45000, 20000, 150000, 32000, 12000], // Extracted from your previous structural data
      chart: {
        height: 320,
        type: "pie"
      },
      labels: ["Food", "Transport", "Rent", "Bills", "Entertainment"],
      colors: ["#ef4444", "#3b82f6", "#f59e0b", "#6366f1", "#ec4899"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: 200 },
            legend: { position: "bottom" }
          }
        }
      ],
      legend: { position: "right" }
    };

    // 柱 3. BAR CHART: Monthly Expenses Breakdown
    this.barChartOptions = {
      series: [
        {
          name: "Expenses (FCFA)",
          data: [210000, 185000, 245000, 190000, 259000, 215000]
        }
      ],
      chart: {
        height: 320,
        type: "bar",
        toolbar: { show: false }
      },
      colors: ["#6366f1"], // Indigo blue accent
      dataLabels: { enabled: false },
      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
      }
    };
  }
}