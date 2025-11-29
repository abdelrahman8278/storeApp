import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private http: HttpClient){}
  private readonly VALID_USER = {
    email: 'john.doe@example.com',
    password: 'password123'
  };

  login(body:any): any {
    return this.http.post('https://api.freeapi.app/api/v1/users/login',body)
  }

  isAuthenticated(): boolean {
    /* return !!localStorage.getItem('token'); */
    return true;
  }

  logout() {
    localStorage.removeItem('token');
  }
}
