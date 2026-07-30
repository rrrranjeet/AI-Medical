import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-card-header">
          <h1>🏥 AI Medical Diagnosis</h1>
          <p>Sign in to your account</p>
        </div>

        <div class="login-card-content">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="custom-form-field">
              <label class="custom-form-label">Email</label>
              <input 
                class="custom-form-input" 
                [class.error]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
                formControlName="email" 
                type="email" 
                placeholder="Enter your email">
              <span class="custom-form-error" *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
                <span *ngIf="loginForm.get('email')?.hasError('required')">Email is required</span>
                <span *ngIf="loginForm.get('email')?.hasError('email')">Please enter a valid email</span>
              </span>
            </div>

            <div class="custom-form-field">
              <label class="custom-form-label">Password</label>
              <input 
                class="custom-form-input" 
                [class.error]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
                formControlName="password" 
                type="password" 
                placeholder="Enter your password">
              <span class="custom-form-error" *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                Password is required
              </span>
            </div>

            <button 
              type="submit" 
              class="custom-btn custom-btn-primary custom-btn-lg submit-btn"
              [disabled]="loginForm.invalid || loading">
              <span class="custom-spinner custom-spinner-sm" *ngIf="loading"></span>
              <span *ngIf="!loading">Sign In</span>
            </button>
          </form>

          <!-- Social Login Section -->
          <div class="social-login-section">
            <div class="divider">
              <span class="divider-text">OR</span>
            </div>
            <div class="social-buttons">
              <button type="button" class="social-btn google-btn" (click)="loginWithGoogle()">
                <svg class="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Continue with Google</span>
              </button>
              <button type="button" class="social-btn github-btn" (click)="loginWithGitHub()">
                <svg class="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85l-.01 2.75c0 .27.18.58.69.48A10.003 10.003 0 0022 12c0-5.523-4.477-10-10-10z" fill="white"/>
                </svg>
                <span>Continue with GitHub</span>
              </button>
            </div>
          </div>

          <div class="register-link">
            <p>Don't have an account? 
              <a routerLink="/register">Register here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      background: linear-gradient(135deg, #0D9488 0%, #0F766E 100%);
    }

    .login-card {
      max-width: 420px;
      width: 100%;
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
      overflow: hidden;
    }

    .login-card-header {
      text-align: center;
      padding: 32px 32px 24px;
      background: linear-gradient(135deg, #0D9488 0%, #14B8A6 100%);
      color: white;
    }

    .login-card-header h1 {
      color: white;
      margin-bottom: 8px;
      font-size: 24px;
    }

    .login-card-header p {
      color: rgba(255, 255, 255, 0.9);
      margin: 0;
      font-size: 14px;
    }

    .login-card-content {
      padding: 32px;
    }

    .submit-btn {
      width: 100%;
      height: 48px;
      font-size: 16px;
      margin-top: 16px;
      border-radius: 8px;
    }

    .register-link {
      text-align: center;
      margin-top: 24px;
    }

    .register-link a {
      color: #0D9488;
      text-decoration: none;
      font-weight: 500;
    }

    .register-link a:hover {
      text-decoration: underline;
    }

    .custom-spinner {
      margin-right: 8px;
    }

    /* Social Login Section */
    .social-login-section {
      margin-top: 24px;
    }

    .divider {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
    }

    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #e5e7eb;
    }

    .divider-text {
      padding: 0 16px;
      color: #6b7280;
      font-size: 13px;
      font-weight: 500;
    }

    .social-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .social-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px 16px;
      font-size: 14px;
      font-weight: 500;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 1px solid #e5e7eb;
      background: white;
    }

    .social-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .google-btn {
      color: #374151;
    }

    .google-btn:hover {
      background: #f9fafb;
      border-color: #d1d5db;
      transform: translateY(-2px);
    }

    .github-btn {
      background: #1f2937;
      color: white;
      border-color: #1f2937;
    }

    .github-btn:hover {
      background: #111827;
      transform: translateY(-2px);
    }

    @media (max-width: 480px) {
      .social-buttons {
        grid-template-columns: 1fr;
        gap: 10px;
      }

      .social-btn {
        padding: 12px;
        font-size: 13px;
      }

      .social-icon {
        width: 18px;
        height: 18px;
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    // Check if user is already logged in
    if (this.authService.isTokenValid()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      const { email, password } = this.loginForm.value;

      this.authService.login(email, password).subscribe({
        next: (response) => {
          this.loading = false;
          this.showToast('Login successful!', 'success');
          
          // Redirect based on user type
          if (response.user.isDoctor) {
            this.router.navigate(['/dashboard']);
          } else {
            this.router.navigate(['/dashboard']);
          }
        },
        error: (error) => {
          this.loading = false;
          const message = error.error?.error || 'Login failed. Please try again.';
          this.showToast(message, 'error');
        }
      });
    }
  }

  private showToast(message: string, type: string): void {
    const toastContainer = document.querySelector('.toast-container') as HTMLElement ||
      this.createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    toast.innerHTML = `
      <span class="custom-icon">${type === 'success' ? 'check_circle' : 'error'}</span>
      <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  private createToastContainer(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  }

  // Social Login Methods
  loginWithGoogle(): void {
    this.authService.loginWithGoogle();
  }

  loginWithGitHub(): void {
    this.authService.loginWithGitHub();
  }
}
