import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  template: `
    <div class="auth-card">
      <h2>Register</h2>

      <input [(ngModel)]="name" placeholder="Name" />
      <input [(ngModel)]="email" placeholder="Email" />
      <input [(ngModel)]="password" type="password" placeholder="Password" />

      <button (click)="register()">Register</button>

      <p class="link">
        Already have an account?
        <a routerLink="/login">Login</a>
      </p>
    </div>
  `,
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';

  constructor(private auth: AuthService) {}

  register() {
    this.auth
      .register({
        name: this.name,
        email: this.email,
        password: this.password,
      })
      .subscribe({
        next: () => alert('Registered! Please login.'),
        error: (e) => console.error(e),
      });
  }
}
