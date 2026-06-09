import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="w-64 bg-slate-900 text-white p-4">
      <a routerLink="/dashboard" routerLinkActive="font-bold text-teal-400" class="block py-2">
        Dashboard
      </a>
      <a routerLink="/income" routerLinkActive="font-bold text-teal-400" class="block py-2">
        Income
      </a>
      <a routerLink="/expenses" routerLinkActive="font-bold text-teal-400" class="block py-2">
        Expenses
      </a>
    </nav>
  `
})
export class SidebarComponent { }