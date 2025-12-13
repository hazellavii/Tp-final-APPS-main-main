import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login-component.html',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    const ok = this.auth.login(this.email, this.password);

    if (!ok) {
      this.error = "Usuario inexistente — registrate.";
      return;
    }

    this.router.navigate(['/dashboard']);
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}

