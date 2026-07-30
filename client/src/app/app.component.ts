import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <app-navigation *ngIf="isLoggedIn"></app-navigation>
      <main [class.with-nav]="isLoggedIn">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    main {
      flex: 1;
      padding: 20px;
    }
    
    main.with-nav {
      margin-top: 64px;
    }
    
    @media (max-width: 768px) {
      main.with-nav {
        margin-top: 56px;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  isLoggedIn = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private translate: TranslateService
  ) {
    // Set default language to "en"
    this.translate.setDefaultLang('en');
    this.translate.use('en');
  }

  ngOnInit() {
    this.authService.isAuthenticated$.subscribe(
      isAuthenticated => {
        this.isLoggedIn = isAuthenticated;
        
        // Only redirect to login if user is not authenticated and not on home, login, or register pages
        if (!isAuthenticated && 
            this.router.url !== '/login' && 
            this.router.url !== '/register' && 
            this.router.url !== '/' && 
            this.router.url !== '/home') {
          this.router.navigate(['/login']);
        }
      }
    );
  }
} 