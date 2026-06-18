import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Registration } from './pages/registration/registration';
import { Home } from './home/home';
import { Newapplication } from './newapplication/newapplication';
import { ApplicationList } from './application-list/application-list';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'application-list', component: ApplicationList },
  { path: 'new-application', component: Newapplication },

  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'register', component: Registration },
  // if path is unknown
  { path: '**', redirectTo: 'home' },
];
