import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmployeeService {

 
  private employees = [
    { id: 1, name: 'Naira Muskan', designation: 'CEO', email: 'naira@test.com' },
    { id: 2, name: 'Emily Johnson', designation: 'Innovation Officer', email: 'emily@test.com' },
    { id: 3, name: 'Jessica Miller', designation: 'Product Manager', email: 'jessica@test.com' }
  ];

  constructor() {}

  getEmployees(): Observable<any[]> {
    return of(this.employees);
  }

  getEmployeeById(id: number) {
    const emp = this.employees.find(e => e.id === id);
    return of(emp);
  }

  addEmployee(data: any) {
    data.id = this.employees.length + 1;
    this.employees.push(data);
    return of(data);
  }

  updateEmployee(id: number, data: any) {
    const index = this.employees.findIndex(e => e.id === id);
    if (index !== -1) {
      this.employees[index] = { ...data, id };
    }
    return of(this.employees[index]);
  }
}
