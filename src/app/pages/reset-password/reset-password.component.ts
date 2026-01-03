import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service';
import { LoaderService } from '../../services/loader.service';
import { LoaderComponent } from '../../shared/components/loader/loader.component';

@Component({
  standalone: true,
  selector: 'app-reset-password',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, LoaderComponent],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  resetForm!: FormGroup;
  otpSent = false;
  isLoadingOtp = false;      // For Send OTP button
  isLoadingReset = false;    // For Reset Password button

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private alertService: AlertService,
    private loaderService: LoaderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      otp1: ['', Validators.required],
      otp2: ['', Validators.required],
      otp3: ['', Validators.required],
      otp4: ['', Validators.required],
      otp5: ['', Validators.required],
      otp6: ['', Validators.required],
    });
  }

  // 🔹 SEND OTP
  sendOtp() {
    const emailCtrl = this.resetForm.get('email');

    if (!emailCtrl?.value) {
      this.alertService.showError('Email is required');
      return;
    }
    if (emailCtrl.invalid) {
      this.alertService.showError('Please enter a valid email address');
      return;
    }

    this.isLoadingOtp = true;
    this.loaderService.show();

    this.authService.generateOtp(emailCtrl.value).subscribe({
      next: () => {
        this.isLoadingOtp = false;
        this.loaderService.hide();
        this.otpSent = true;
        this.alertService.showSuccess('OTP has been sent to your registered email');
      },
      error: (err) => {
        this.isLoadingOtp = false;
        this.loaderService.hide();
        this.alertService.showError(err.error?.message || 'Failed to send OTP');
      }
    });
  }

  // 🔹 RESET PASSWORD
  resetPassword() {
    if (this.resetForm.invalid) {
      if (this.resetForm.get('newPassword')?.errors) {
        if (this.resetForm.get('newPassword')?.errors?.['required']) {
          this.alertService.showError('New password is required');
          return;
        }
        if (this.resetForm.get('newPassword')?.errors?.['minlength']) {
          this.alertService.showError('Password must be at least 8 characters');
          return;
        }
      }
      this.alertService.showError('Please enter complete OTP');
      return;
    }

    const otp = [
      this.resetForm.value.otp1,
      this.resetForm.value.otp2,
      this.resetForm.value.otp3,
      this.resetForm.value.otp4,
      this.resetForm.value.otp5,
      this.resetForm.value.otp6
    ].join('');

    const payload = {
      email: this.resetForm.value.email,
      otp: otp,
      newPassword: this.resetForm.value.newPassword
    };

    this.isLoadingReset = true;
    this.loaderService.show();

    this.authService.tempPasswordReset(payload).subscribe({
      next: (res) => {
        this.isLoadingReset = false;
        this.loaderService.hide();
        this.alertService.showSuccess('Password reset successful. Please login again.');
        this.resetForm.reset();
        this.otpSent = false;
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.isLoadingReset = false;
        this.loaderService.hide();
        this.alertService.showError(err.error?.message || 'Password reset failed');
      }
    });
  }

  moveFocus(event: any, nextInputName: string) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1) {
      const nextInput = document.querySelector<HTMLInputElement>(
        `input[formcontrolname="${nextInputName}"]`
      );
      nextInput?.focus();
    }
  }
}
