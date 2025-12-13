import { Injectable } from '@angular/core';
import { User } from '../models/user-model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storageKey = 'users';
  private sessionKey = 'currentUser';

  constructor() {}


  getUsers(): User[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }


  register(user: User): boolean {
    let users = this.getUsers();


    if (users.some(u => u.email === user.email)) return false;

    users.push(user);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
    return true;
  }

 
  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) return false;

    localStorage.setItem(this.sessionKey, JSON.stringify(user));
    return true;
  }

  
  getCurrentUser(): User | null {
    const data = localStorage.getItem(this.sessionKey);
    return data ? JSON.parse(data) : null;
  }

 
  logout() {
    localStorage.removeItem(this.sessionKey);
  }
}

