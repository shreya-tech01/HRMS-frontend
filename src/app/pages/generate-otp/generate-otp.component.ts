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
  selector: 'app-generate-otp',
  imports: [CommonModule, ReactiveFormsModule, LoaderComponent, RouterModule],
  templateUrl: './generate-otp.component.html',
  styleUrls: ['./generate-otp.component.css']
})
export class GenerateOtpComponent implements OnInit {
  otpForm!: FormGroup;
  isLoading = false;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private alertService: AlertService,
    private loaderService: LoaderService,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.otpForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }
  sendOtp() {
    const emailCtrl = this.otpForm.get('email');
    if (!emailCtrl?.value) {
      this.alertService.showError('Email is required');
      return;
    }
    if (emailCtrl.invalid) {
      this.alertService.showError('Please enter a valid email address');
      return;
    }
    this.isLoading = true;
    this.loaderService.show();
    const email = emailCtrl.value;
    this.authService.generateOtp(email).subscribe({
      next: () => {
        this.isLoading = false;
        this.loaderService.hide();
        this.alertService.showSuccess(
          'OTP has been sent successfully to your email'
        );
        setTimeout(() => {
          this.router.navigate(['/reset-password']);
        }, 1500);
      },
      error: (err) => {
        this.isLoading = false;
        this.loaderService.hide();
        if (err.error?.errorCode === 'EMAIL_NOT_FOUND') {
          this.alertService.showError('Email ID is not registered');
        } else {
          this.alertService.showError(
            err.error?.message || 'Unable to send OTP. Please try again.'
          );
        }
      }
    });
  }
}
