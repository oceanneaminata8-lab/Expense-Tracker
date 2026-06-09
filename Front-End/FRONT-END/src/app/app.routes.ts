import { Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome';

// The application shell owns screen rendering and keeps the URL in sync.
// Components are not mounted through a router outlet.
export const routes: Routes = [
  { path: '**', component: WelcomeComponent }
];
