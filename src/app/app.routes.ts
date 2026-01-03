import { Routes } from '@angular/router';
import { SiteLayoutComponent } from './website/layout/site-layout/site-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';

import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { HrDashboardComponent } from './pages/hr/hr-dashboard/hr-dashboard.component';
import { ManagerDashboardComponent } from './pages/manager/manager-dashboard/manager-dashboard.component';
import { EmployeeDashboardComponent } from './pages/employee/employee-dashboard/employee-dashboard.component';

import { EmployeeListComponent } from './pages/employee/employee-list/employee-list.component';
import { EmployeeFormComponent } from './pages/employee/employee-form/employee-form.component';
import { AuthLayoutComponent } from '../app/website/layout/auth-layout/auth-layout.component';
import { AboutComponent } from './pages/about/about.component';
import { CoreHrmsComponent } from './pages/products/core-hrms/core-hrms.component';
import { RegisterComponent } from './pages/register/register.component';
import { ResetPasswordComponent } from './pages/reset-password/reset-password.component';
import {GenerateOtpComponent} from './pages/generate-otp/generate-otp.component';
import { AuthGuard } from './auth/auth.guard';
import { UserManagementComponent } from './pages/admin/user-management/user-management.component';
import {ContactComponent} from './pages/contact/contact.component';
import {FeaturesComponent} from './pages/features/features.component';

export const routes: Routes = [
  // Public routes (no guard)
  {
    path: 'login',
    component: AuthLayoutComponent,
    children: [{ path: '', component: LoginComponent }]
  },
  {
    path: 'register',
    component: AuthLayoutComponent,
    children: [{ path: '', component: RegisterComponent }]
  },
  {
    path: 'reset-password',
    component: AuthLayoutComponent,
    children: [{ path: '', component: ResetPasswordComponent }]
  },
  {
    path: 'generate-otp',
    component: AuthLayoutComponent,
    children: [{ path: '', component: GenerateOtpComponent }]
  },
  {
    path: '',
    component: SiteLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'products/core-hrms', component: CoreHrmsComponent },
      { path: 'features', component: FeaturesComponent },
      { path: 'contact', component: ContactComponent }
    ]
  },

  // Protected routes with AuthGuard
  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard] // ← protected
  },
  {
    path: 'hr/dashboard',
    component: HrDashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'manager/dashboard',
    component: ManagerDashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'employee/dashboard',
    component: EmployeeDashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'employees',
    component: EmployeeListComponent,
    canActivate: [AuthGuard] // ← protect if needed
  },
  {
    path: 'employees/add',
    component: EmployeeFormComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'employees/edit/:id',
    component: EmployeeFormComponent,
    canActivate: [AuthGuard]
  },

  // User Management route (Admin only) - Single component with tabs
  {
    path: 'admin/user-management',
    component: UserManagementComponent,
    canActivate: [AuthGuard]
  },

  // Catch-all
  { path: '**', redirectTo: '' }
];