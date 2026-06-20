import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../employee';

@Injectable({
    providedIn: 'root'
})

export class EmployeeService {

    private apiUrl = 'http://localhost:5005/api/Employees';

    constructor(private http: HttpClient) { }

    getEmployees(): Observable<Employee[]> {
        return this.http.get<Employee[]>(this.apiUrl);
    }
    addEmployee(employee: Employee) {
        return this.http.post<Employee>(this.apiUrl, employee);
    }
    deleteEmployee(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }

    updateEmployee(employee: Employee) {
        return this.http.put(
            `${this.apiUrl}/${employee.id}`,
            employee
        );
    }
}
