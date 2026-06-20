import { Component, OnInit } from '@angular/core';
import { Employee } from '../../employee';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  employees: Employee[] = [];

  newEmployee: Employee = {
    id: 0,
    name: '',
    email: '',
    department: ''
  };

  constructor(private employeeService: EmployeeService) { }



  ngOnInit(): void {
    this.loadEmployees();
  }
  loadEmployees() {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }
  addEmployee() {
     if (
    !this.newEmployee.name.trim() ||
    !this.newEmployee.email.trim() ||
    !this.newEmployee.department.trim()
  ) {
    alert('Please fill all fields');
    return;
  }
  
    this.employeeService.addEmployee(this.newEmployee)
      .subscribe(() => {

        this.loadEmployees();

        this.newEmployee = {
          id: 0,
          name: '',
          email: '',
          department: ''
        };
      });
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id)
      .subscribe(() => {
        this.loadEmployees();
      });
  }

  editEmployee(employee: Employee) {

    const updatedName =
      prompt('Enter Name', employee.name);

    if (!updatedName) return;

    const updatedEmployee = {
      ...employee,
      name: updatedName
    };

    this.employeeService
      .updateEmployee(updatedEmployee)
      .subscribe(() => {
        this.loadEmployees();
      });
  }

}
