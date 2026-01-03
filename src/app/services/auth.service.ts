import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import jwt_decode from 'jwt-decode';
import jwtDecode from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}
//   login(payload: { email: string; password: string }): Observable<any> {
//   return this.http.post(`${this.baseUrl}/login`, payload);
//  }
  login(payload: { email: string; password: string }): Observable<string> {
    return this.http.post(
      `${this.baseUrl}/login`,
      payload,
      { responseType: 'text' }
    );
  }
  getDecodedToken(): any {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch (error) {
      console.error('Invalid token', error);
      return null;
    }
  }
  getUserRole(): string | null {
    const decoded = this.getDecodedToken();
    return decoded?.role || null; 
  }

  // Optional: Get username/email
  getUsername(): string | null {
    const decoded = this.getDecodedToken();
    return decoded?.sub || null;
  }
  
  logout(): void {
    localStorage.removeItem('token');
  }
  getUserInfo(): any {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      return jwt_decode(token as string);
    } catch (e) {
      console.error('Invalid token', e);
      return null;
    }
  }

  getUserName(): string | null {
    const info = this.getUserInfo();
    return info?.sub || null; 
  }

  getDisplayName(): string {
    const info = this.getUserInfo();
    return info?.name || info?.username || info?.sub || 'User';
  }

  // Register user
  registerUser(payload: any, createdBy: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/register?createdBy=${createdBy}`, payload);
  }

  // Generate OTP
  generateOtp(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/generateOtp`, { email },{ responseType: 'text' });
  }

tempPasswordReset(payload: { email: string; newPassword: string; otp: string }): Observable<any> {
  return this.http.post(
    `${this.baseUrl}/tempPasswordReset`,
    payload,
    { responseType: 'text' }
  );
}

  // User management
  getAllUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/getAllUsers`);
  }

  getUserByEmail(email: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/getUserByEmail?email=${email}`);
  }

  updateUser(email: string, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateUser/${email}`, payload);
  }

  deleteUser(email: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/deleteUser/${email}`,{ responseType: 'text' });
  }
}