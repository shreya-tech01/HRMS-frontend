import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';
import { LoaderService } from '../../services/loader.service';
import { LoaderComponent } from '../../shared/components/loader/loader.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    LoaderComponent
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  hide: boolean = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private alertService: AlertService,
    private loaderService: LoaderService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onLogin(): void {

  if (this.loginForm.invalid) {

    if (this.loginForm.get('email')?.errors) {

      if (this.loginForm.get('email')?.errors?.['required']) {
        this.alertService.showError('Email is required');
        return;
      }

      if (this.loginForm.get('email')?.errors?.['email']) {
        this.alertService.showError('Please enter a valid email address');
        return;
      }
    }

    if (this.loginForm.get('password')?.errors) {

      if (this.loginForm.get('password')?.errors?.['required']) {
        this.alertService.showError('Password is required');
        return;
      }
    }

    return;
  }
  this.loaderService.show();

  const payload = this.loginForm.value;

  this.authService.login(payload).subscribe({
    next: (token: string) => {
      this.loaderService.hide();
      localStorage.setItem('token', token);

      const role = this.authService.getUserRole();

      if (role === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      } else if (role === 'MANAGER') {
        this.router.navigate(['/manager/dashboard']);
      } else if (role === 'EMPLOYEE') {
        this.router.navigate(['/employee/dashboard']);
      } else if (role === 'HR') {
        this.router.navigate(['/hr/dashboard']);
      } else {
        this.router.navigate(['/']);
      }
    },

    error: (err) => {
      this.loaderService.hide();
      this.loginForm.reset();

      this.alertService.showError(
        err.error?.message || 'Invalid email or password'
      );
    }
  });
}

}
