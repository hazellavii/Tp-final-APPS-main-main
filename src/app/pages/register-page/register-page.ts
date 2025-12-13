import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../../models/user-model';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  name = '';
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    const newUser: User = {
      id: Date.now(),
      name: this.name,
      email: this.email,
      password: this.password
    };

    const ok = this.auth.register(newUser);

    if (!ok) {
      this.error = 'Ya existe un usuario con ese email.';
      return;
    }

    this.router.navigate(['/login']);
  }
}

