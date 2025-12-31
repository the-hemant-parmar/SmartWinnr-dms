import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule], // 👈 REQUIRED
  template: `
    <div class="auth-card">
      <h2>Login</h2>

      <input [(ngModel)]="email" placeholder="Email" />
      <input [(ngModel)]="password" type="password" placeholder="Password" />

      <button (click)="login()">Login</button>

      <p class="link">
        New user?
        <a routerLink="/register">Register</a>
      </p>
    </div>
  `,
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (r) => {
        localStorage.setItem('token', r.token);
        this.router.navigate(['/docs']);
      },
      error: (e) => alert('Invalid credentials'),
    });
  }
}
