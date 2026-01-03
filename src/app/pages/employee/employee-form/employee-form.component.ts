import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnChanges {
  @Input() isEdit: boolean = false;
  @Input() employeeData: any = null;

  employeeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      department: ['', Validators.required]
    });
  }

  ngOnChanges() {
    if (this.isEdit && this.employeeData) {
      this.employeeForm.patchValue(this.employeeData);
    }
  }

  submitForm() {
    if (this.employeeForm.valid) {
      console.log('Form submitted:', this.employeeForm.value);
    }
  }
  openMenu: string | null = null;
    
    toggleMenu(menu: string) {
    if (this.openMenu === menu) {
      this.openMenu = '';
    } else {
      this.openMenu = menu;
    }
  }
}
