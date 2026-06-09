import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SystemNotification {
  id: number;
  type: 'danger' | 'warning' | 'success';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notifications.html'
})
export class NotificationsComponent {
  // Master Notification Tracking Logs
  alertsLog: SystemNotification[] = [
    {
      id: 1,
      type: 'danger',
      title: 'Strict Budget Exceeded',
      message: 'Your Food Budget has crossed its configured 50,000 FCFA allocation ceiling by 5,000 FCFA.',
      timestamp: 'Just Now',
      isRead: false
    },
    {
      id: 2,
      type: 'warning',
      title: 'Upcoming Bill Overdue',
      message: 'Electricity utility invoice parameter (30,000 FCFA) expires in less than 48 hours.',
      timestamp: '2 Hours Ago',
      isRead: false
    },
    {
      id: 3,
      type: 'success',
      title: 'Savings Milestone Achieved 🎉',
      message: 'Congratulations! You have completed 100% of your target goal: "Buy Core i7 Development Laptop" (500,000 FCFA).',
      timestamp: '1 Day Ago',
      isRead: true
    }
  ];

  // User Notification Settings Configuration Bindings
  emailEnabled: boolean = true;
  smsEnabled: boolean = false;
  userPhoneNumber: string = '+237600000000'; // Standard regional prefix format placeholder

  get unreadCount(): number {
    return this.alertsLog.filter(a => !a.isRead).length;
  }

  markAllAsRead() {
    this.alertsLog.forEach(a => a.isRead = true);
  }

  clearNotification(id: number) {
    this.alertsLog = this.alertsLog.filter(a => a.id !== id);
  }

  // Simulates a manual trigger validation push check
  simulateSmsPush() {
    if (!this.userPhoneNumber) {
      alert('Please configure a valid mobile hardware communication target route.');
      return;
    }
    alert(`SMS trigger warning dispatched to ${this.userPhoneNumber} securely via Twilio node infrastructure channels!`);
  }
}