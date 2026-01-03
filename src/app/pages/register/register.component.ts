import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { LoaderService } from '../../services/loader.service';
import { LoaderComponent } from '../../shared/components/loader/loader.component';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule,RouterModule,LoaderComponent],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  roles = ['ADMIN', 'HR', 'MANAGER', 'EMPLOYEE'];
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private loaderService: LoaderService
  ) {}
  ngOnInit(): void {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      userName: ['', Validators.required],
      phone: ['', Validators.required],
      role: ['', Validators.required]
    });
  }
  onRegister(): void {
    if (this.registerForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Form',
        text: 'Please fill all required fields correctly'
      });
      return;
    }
    const adminId = 1;
    this.loaderService.show(); 
    this.authService.registerUser(this.registerForm.value, adminId)
      .subscribe({
        next: () => {
          console.timeEnd('API TIME');
          this.loaderService.hide(); 
         Swal.fire({
            icon: 'success',
            title: 'Registration Successful 🎉',
            text: 'User login credentials have been sent to the registered email.',
            timer: 1000,
            timerProgressBar: true,
            showConfirmButton: false,
            background: '#ffffff',
            iconColor: '#16a34a',
            customClass: {
              popup: 'swal-modern',
              title: 'swal-title',
              htmlContainer: 'swal-text'
            }
          });
          this.registerForm.reset();
        },
        error: (err) => {
          console.timeEnd('API TIME');
          this.loaderService.hide(); 
          Swal.fire({
            icon: 'error',
            title: 'Registration Failed',
            text: err.error?.message || 'Something went wrong'
          });
        }
      });
  }
}
