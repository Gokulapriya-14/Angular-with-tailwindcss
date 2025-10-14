// src/app/service/user.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

export interface User {
  id?: number;
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
 
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

login(email: string, password: string): Observable<User | null> {
  return this.http.get<User[]>(this.apiUrl).pipe(
    map(users => users.find(u => u.email === email && u.password === password) || null),
    tap(user => {
      if (user) {
        // Store user info in localStorage as a side effect
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'logged-in'); // example token
      }
    }),
    catchError(error => {
      console.error('Login error:', error);
      return of(null); 
    })
  );
}
checkEmailExists(email: string): Observable<boolean> {
  return this.http.get<User[]>(`${this.apiUrl}?email=${email}`).pipe(
    map(users => users.length > 0), // If email already exists, return true
    catchError(error => {
      console.error('Error checking email:', error);
      return of(false); 
    })
  );
}
getUserById(id: string): Observable<User> {
  return this.http.get<User>(`${this.apiUrl}/${id}`);
}



}