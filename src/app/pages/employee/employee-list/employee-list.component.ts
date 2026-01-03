import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EmployeeFormComponent],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent {
  employees: any[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890', department: 'HR' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '9876543210', department: 'IT' }
  ];

  isEdit: boolean = false;
  selectedEmployee: any = null;

  employeeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      department: ['', Validators.required]
    });
  }

  addEmployee() {
    this.isEdit = false;
    this.selectedEmployee = null;
    this.employeeForm.reset();
  }

  editEmployee(emp: any) {
    this.isEdit = true;
    this.selectedEmployee = emp;
    this.employeeForm.patchValue(emp);
  }

  submitForm() {
    if (this.employeeForm.valid) {
      if (this.isEdit) {
        Object.assign(this.selectedEmployee, this.employeeForm.value);
        alert('Employee updated successfully!');
      } else {
        const newEmployee = { id: this.employees.length + 1, ...this.employeeForm.value };
        this.employees.push(newEmployee);
        alert('Employee added successfully!');
      }
      this.employeeForm.reset();
      this.isEdit = false;
      this.selectedEmployee = null;
    } else {
      alert('Please fill all fields correctly.');
    }
  }
}
