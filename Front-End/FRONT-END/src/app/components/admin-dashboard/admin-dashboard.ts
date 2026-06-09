import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface UserProfile {
  id: number;
  username: string;
  email: string;
  joinedDate: string;
  status: 'Active' | 'Suspended';
  totalTransactionsCount: number;
}

interface MasterAuditTransaction {
  id: string;
  user: string;
  type: 'Income' | 'Expense';
  amount: number;
  timestamp: string;
  status: 'Settled' | 'Flagged';
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboardComponent {
  
  // Platform Infrastructure Statistics Metrics
  stats = {
    totalRegisteredUsers: 1420,
    activeSubscribersCount: 1398,
    suspendedAccountsCount: 22,
    grossProcessedVolumeFCFA: 84350000
  };

  // User Management Registry Profile Records
  usersList: UserProfile[] = [
    { id: 101, username: 'Maimuna Dev', email: 'maimuna@fintrack.internal', joinedDate: '2026-01-15', status: 'Active', totalTransactionsCount: 148 },
    { id: 102, username: 'Amadou Diallo', email: 'amadou.d@fintrack.net', joinedDate: '2026-02-10', status: 'Active', totalTransactionsCount: 34 },
    { id: 103, username: 'Christian Kamga', email: 'kamga@fintrack.org', joinedDate: '2026-03-01', status: 'Suspended', totalTransactionsCount: 12 },
    { id: 104, username: 'Florence Ngo', email: 'florence.ngo@fintrack.cm', joinedDate: '2026-04-18', status: 'Active', totalTransactionsCount: 89 }
  ];

  // Real-time Master Audit Log Queue Elements
  globalTransactions: MasterAuditTransaction[] = [
    { id: 'TX-9011', user: 'Maimuna Dev', type: 'Income', amount: 350000, timestamp: '2026-05-25 10:45', status: 'Settled' },
    { id: 'TX-9012', user: 'Christian Kamga', type: 'Expense', amount: 125000, timestamp: '2026-05-25 11:02', status: 'Flagged' },
    { id: 'TX-9013', user: 'Amadou Diallo', type: 'Expense', amount: 45000, timestamp: '2026-05-25 11:30', status: 'Settled' },
    { id: 'TX-9014', user: 'Florence Ngo', type: 'Income', amount: 600000, timestamp: '2026-05-25 11:55', status: 'Settled' }
  ];

  // Lifecycle Method: Toggle User Permissions State
  toggleUserAccountStatus(user: UserProfile) {
    if (user.status === 'Active') {
      user.status = 'Suspended';
      this.stats.activeSubscribersCount--;
      this.stats.suspendedAccountsCount++;
    } else {
      user.status = 'Active';
      this.stats.activeSubscribersCount++;
      this.stats.suspendedAccountsCount--;
    }
  }

  // Auditing Action: Override transaction flag levels
  toggleAuditSecurityStatus(tx: MasterAuditTransaction) {
    tx.status = tx.status === 'Settled' ? 'Flagged' : 'Settled';
  }
}