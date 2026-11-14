import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Students } from './students/students';
import { Payments } from './payments/payments';
import { LoadStudents } from './load-students/load-students';
import { LoadPayments } from './load-payments/load-payments';
import { Dashboard } from './dashboard/dashboard';
import { Profile } from './profile/profile';
import { AdminTemplate } from './admin-template/admin-template';
import { authGuard } from './guards/auth-guard';
import { authorizationGuard } from './guards/authorization-guard';

const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  {
    path: 'admin',
    component: AdminTemplate,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: Home },
      { path: 'students', component: Students },
      { path: 'payments', component: Payments },
      {
        path: 'load-students',
        component: LoadStudents,
        canActivate: [authorizationGuard],
        data: { roles: ['ADMIN'] },
      },
      {
        path: 'load-payments',
        component: LoadPayments,
        canActivate: [authorizationGuard],
        data: { roles: ['ADMIN'] },
      },
      { path: 'dashboard', component: Dashboard },
      { path: 'profile', component: Profile },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
