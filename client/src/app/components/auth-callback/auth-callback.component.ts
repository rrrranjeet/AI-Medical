import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-callback',
  template: `
    <div class="callback-container">
      <div class="spinner"></div>
      <p>Completing login...</p>
    </div>
  `,
  styles: [`
    .callback-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      color: white;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 20px;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    p {
      font-size: 18px;
      font-weight: 500;
    }
  `]
})
export class AuthCallbackComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Get token and user from URL query params
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      const userStr = params['user'];

      if (token && userStr) {
        try {
          const user = JSON.parse(decodeURIComponent(userStr));
          
          // Store token and user data
          this.authService.handleOAuthCallback(token, user);
          
          // Show success message
          this.showToast('Login successful!', 'success');
          
          // Redirect to dashboard
          this.router.navigate(['/dashboard']);
        } catch (error) {
          console.error('OAuth callback error:', error);
          this.showToast('Login failed. Please try again.', 'error');
          this.router.navigate(['/login']);
        }
      } else {
        // No token or user data, redirect to login
        this.router.navigate(['/login']);
      }
    });
  }

  private showToast(message: string, type: string): void {
    const toastContainer = document.querySelector('.toast-container') as HTMLElement ||
      this.createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    toast.innerHTML = `
      <span class="custom-icon">${type === 'success' ? '✓' : '✗'}</span>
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
}
