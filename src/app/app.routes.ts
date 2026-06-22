import { Routes } from '@angular/router';
import { Login } from './pages/login/login';

import { DashboardComponent } from './components/dashboard/dashboard';
import { TasksComponent } from './pages/tasks/tasks';
import { Home } from './pages/home/home';
import { ProfileComponent } from './pages/profile/profile';
import { SettingsComponent } from './pages/settings/settings';
import { RegisterComponent } from './components/register/register';

export const routes = [
   {
    path: 'home',
    component: Home
  },
  { path: 'login', component: Login },
  { path: 'register', component: RegisterComponent },
  
  
  { path: '', redirectTo: 'login', pathMatch: 'full'
    
   },

 
 
   {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'tasks',
    component: TasksComponent

  },
   {
    path: 'profile',
    component: ProfileComponent
  },
  {
    path: 'settings',
    component: SettingsComponent
  }

];