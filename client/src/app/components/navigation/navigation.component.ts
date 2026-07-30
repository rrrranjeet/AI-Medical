import { Component, HostListener, OnInit } from '@angular/core';
import { AuthService, User } from '../../services/auth.service';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

@Component({
  selector: 'app-navigation',
  template: `
    <!-- Emergency Banner (UI Mock) -->
    <div class="emergency-banner" *ngIf="showEmergencyBanner">
      <span class="custom-icon">emergency</span>
      <span class="banner-text">{{ 'app.emergencyBanner' | translate }}</span>
      <button class="banner-btn" (click)="getEmergencyHelp()">{{ 'app.getEmergencyHelp' | translate }}</button>
    </div>

    <!-- Main Navigation Toolbar -->
    <header class="custom-toolbar nav-toolbar">
      <div class="nav-container">
        <!-- Brand Logo -->
        <div class="nav-brand" routerLink="/dashboard">
          <div class="brand-icon-wrapper">
            <span class="custom-icon brand-icon">local_hospital</span>
          </div>
          <div class="brand-text-wrapper">
            <span class="brand-name">MedAI</span>
            <span class="brand-tagline">Medical Diagnosis</span>
          </div>
        </div>

        <!-- Navigation Links -->
        <nav class="nav-links" *ngIf="currentUser">
          <a 
            routerLink="/dashboard" 
            routerLinkActive="active-link"
            class="nav-link">
            <span class="custom-icon">dashboard</span>
            <span>{{ 'dashboard.title' | translate }}</span>
          </a>
          
          <a 
            routerLink="/diagnosis" 
            routerLinkActive="active-link"
            class="nav-link">
            <span class="custom-icon">healing</span>
            <span>{{ 'diagnosis.title' | translate }}</span>
          </a>
          
          <a 
            routerLink="/history" 
            routerLinkActive="active-link"
            class="nav-link">
            <span class="custom-icon">history</span>
            <span>{{ 'history.title' | translate }}</span>
          </a>
          
          <a 
            routerLink="/nearby" 
            routerLinkActive="active-link"
            class="nav-link">
            <span class="custom-icon">local_hospital</span>
            <span>{{ 'nearby.title' | translate }}</span>
          </a>
          
          <a 
            routerLink="/profile" 
            routerLinkActive="active-link"
            class="nav-link">
            <span class="custom-icon">person</span>
            <span>{{ 'profile.title' | translate }}</span>
          </a>


        </nav>

        <!-- Language Switcher -->
        <div class="language-switcher" *ngIf="currentUser">
          <button class="language-trigger" (click)="toggleLanguageMenu()">
            <span class="language-flag">{{ getCurrentLanguage()?.flag }}</span>
            <span class="language-name">{{ getCurrentLanguage()?.nativeName }}</span>
            <span class="custom-icon dropdown-arrow">expand_more</span>
          </button>
          
          <!-- Language Dropdown -->
          <div class="language-dropdown" *ngIf="showLanguageMenu">
            <div class="language-dropdown-header">
              <span class="custom-icon">language</span>
              <span>{{ 'app.language' | translate }}</span>
            </div>
            <div class="language-list">
              <button 
                *ngFor="let lang of languages" 
                class="language-option"
                [class.active]="currentLanguage === lang.code"
                (click)="switchLanguage(lang)">
                <span class="language-flag">{{ lang.flag }}</span>
                <span class="language-info">
                  <span class="language-native-name">{{ lang.nativeName }}</span>
                  <span class="language-english-name">{{ lang.name }}</span>
                </span>
                <span class="language-check" *ngIf="currentLanguage === lang.code">
                  <span class="custom-icon">check</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- User Menu -->
        <div class="nav-user" *ngIf="currentUser">
          <button class="user-menu-trigger" (click)="toggleUserMenu()">
            <div class="user-avatar">
              {{ getUserInitials() }}
            </div>
          </button>
          
          <!-- Dropdown Menu -->
          <div class="custom-menu user-dropdown" *ngIf="showUserMenu">
            <div class="user-dropdown-header">
              <div class="user-avatar-large">
                {{ getUserInitials() }}
              </div>
              <div class="user-info">
              <p class="user-name">{{ currentUser.name }}</p>
                <p class="user-email">{{ currentUser.email }}</p>
                <span class="user-role" [class]="currentUser.isDoctor ? 'role-doctor' : 'role-patient'">
                  <span class="custom-icon">{{ currentUser.isDoctor ? 'medical_services' : 'person' }}</span>
                  {{ currentUser.isDoctor ? ('app.doctor' | translate) : ('app.patient' | translate) }}
                </span>
              </div>
            </div>
            
            <div class="custom-menu-divider"></div>
            
            <button class="custom-menu-item" routerLink="/profile" (click)="closeUserMenu()">
              <span class="custom-icon">person</span>
              <span>{{ 'app.myProfile' | translate }}</span>
            </button>
            
            <button class="custom-menu-item" routerLink="/history" (click)="closeUserMenu()">
              <span class="custom-icon">history</span>
              <span>{{ 'history.title' | translate }}</span>
            </button>
            
            <div class="custom-menu-divider"></div>
            
            <button class="custom-menu-item danger" (click)="logout()">
              <span class="custom-icon">logout</span>
              <span>{{ 'app.signOut' | translate }}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    /* ==========================================================================
       Premium Medical SaaS Navigation
       Custom CSS Design (No Material Dependencies)
    ========================================================================== */

    /* Emergency Banner */
    .emergency-banner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 12px 24px;
      background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%);
      color: white;
      font-weight: 500;
      font-size: 14px;
      position: relative;
      overflow: hidden;
    }

    .emergency-banner::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
      animation: shimmer 3s infinite;
    }

    @keyframes shimmer {
      0% { left: -100%; }
      100% { left: 100%; }
    }

    .banner-text {
      position: relative;
      z-index: 1;
    }

    .emergency-banner .custom-icon {
      color: #FCD34D;
      font-size: 18px;
      position: relative;
      z-index: 1;
      animation: pulse-icon 1.5s ease-in-out infinite;
    }

    @keyframes pulse-icon {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .banner-btn {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: white;
      border-radius: 8px;
      padding: 6px 14px;
      font-weight: 600;
      font-size: 12px;
      margin-left: 12px;
      position: relative;
      z-index: 1;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .banner-btn:hover {
      background: rgba(255, 255, 255, 0.25);
      transform: translateY(-1px);
    }

    /* Main Toolbar */
    .nav-toolbar {
      background: #FFFFFF !important;
      box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.05), 0 4px 16px -2px rgba(0, 0, 0, 0.04);
      position: fixed;
      top: 44px;
      left: 0;
      right: 0;
      z-index: 1000;
      height: 64px;
      padding: 0;
    }

    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* Brand Section */
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      padding: 6px 0;
      transition: all 0.2s ease;
      border-radius: 10px;
      text-decoration: none;
    }

    .nav-brand:hover {
      transform: translateY(-1px);
    }

    .nav-brand:hover .brand-icon-wrapper {
      box-shadow: 0 6px 20px -4px rgba(13, 148, 136, 0.35);
    }

    .brand-icon-wrapper {
      width: 42px;
      height: 42px;
      background: linear-gradient(135deg, #0D9488 0%, #14B8A6 50%, #2DD4BF 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px -2px rgba(13, 148, 136, 0.25);
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
    }

    .brand-icon {
      color: white;
      font-size: 22px;
    }

    .brand-text-wrapper {
      display: flex;
      flex-direction: column;
    }

    .brand-name {
      font-size: 20px;
      font-weight: 700;
      color: #18181B;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .brand-tagline {
      font-size: 11px;
      color: #71717A;
      font-weight: 500;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    /* Navigation Links */
    .nav-links {
      display: flex;
      align-items: center;
      gap: 4px;
      position: relative;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 10px;
      color: #52525B;
      font-weight: 500;
      font-size: 14px;
      text-decoration: none;
      transition: all 0.2s ease;
      position: relative;
    }

    .nav-link .custom-icon {
      font-size: 19px;
      transition: all 0.2s ease;
    }

    .nav-link:hover {
      background: rgba(13, 148, 136, 0.06);
      color: #0F766E;
    }

    .nav-link:hover .custom-icon {
      transform: translateY(-1px);
    }

    .nav-link.active-link {
      background: rgba(13, 148, 136, 0.1);
      color: #0D9488;
    }

    .nav-link.active-link .custom-icon {
      color: #0D9488;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 6px;
      left: 50%;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, #0D9488, transparent);
      transition: all 0.3s ease;
      opacity: 0;
      transform: translateX(-50%);
    }

    .nav-link:hover::after {
      width: 20px;
      opacity: 1;
    }

    /* User Section */
    .nav-user {
      display: flex;
      align-items: center;
      position: relative;
    }

    .user-menu-trigger {
      padding: 4px;
      border-radius: 12px;
      transition: all 0.2s ease;
      background: none;
      border: none;
      cursor: pointer;
    }

    .user-menu-trigger:hover {
      background: rgba(13, 148, 136, 0.08);
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: linear-gradient(135deg, #0D9488 0%, #14B8A6 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 13px;
      letter-spacing: 0.02em;
      box-shadow: 0 2px 8px rgba(13, 148, 136, 0.2);
      transition: all 0.2s ease;
    }

    .user-avatar:hover {
      transform: scale(1.05) rotate(2deg);
      box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
    }

    /* Dropdown Menu - Premium Glassmorphism */
    .user-dropdown {
      position: fixed;
      top: 120px;
      right: 24px;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 40px -8px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.04);
      padding: 0;
      margin-top: 8px;
      min-width: 280px;
    }

    .user-dropdown-header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px 20px 16px 20px;
      background: linear-gradient(135deg, #F5FFFA 0%, #F9FAFB 100%);
      border-bottom: 1px solid #F4F4F5;
    }

    .user-avatar-large {
      width: 52px;
      height: 52px;
      border-radius: 12px;
      background: linear-gradient(135deg, #0D9488 0%, #14B8A6 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 17px;
      letter-spacing: 0.03em;
      box-shadow: 0 4px 12px rgba(13, 148, 136, 0.25);
      transition: all 0.2s ease;
    }

    .user-avatar-large:hover {
      transform: scale(1.05);
    }

    .user-info {
      flex: 1;
      min-width: 0;
    }

    .user-name {
      font-weight: 600;
      color: #18181B;
      font-size: 15px;
      margin: 0 0 4px 0;
      line-height: 1.3;
    }

    .user-email {
      color: #71717A;
      font-size: 13px;
      margin: 0 0 10px 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.01em;
    }

    .user-role .custom-icon {
      font-size: 13px;
    }

    .role-doctor {
      background: linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%);
      color: #1D4ED8;
    }

    .role-patient {
      background: linear-gradient(135deg, #CCFBF1 0%, #99F6E4 100%);
      color: #0F766E;
    }

    .custom-menu-divider {
      height: 1px;
      background: #F4F4F5;
      margin: 8px 0;
    }

    .user-dropdown .custom-menu-item {
      margin: 4px 8px;
      border-radius: 10px;
      padding: 0 12px;
      transition: all 0.15s ease;
    }

    .user-dropdown .custom-menu-item:hover {
      background: rgba(13, 148, 136, 0.08);
    }

    .user-dropdown .custom-menu-item:first-of-type {
      margin-top: 8px;
    }

    .user-dropdown .custom-menu-item:last-of-type {
      margin-bottom: 8px;
    }

    .logout-btn {
      color: #DC2626 !important;
    }

    .logout-btn .custom-icon {
      color: #DC2626;
    }

    .logout-btn:hover {
      background: #FEF2F2 !important;
    }

    /* ==========================================================================
       Language Switcher Styles
    ========================================================================== */

    .language-switcher {
      display: flex;
      align-items: center;
      position: relative;
      margin-right: 16px;
    }

    .language-trigger {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: rgba(13, 148, 136, 0.08);
      border: 1px solid rgba(13, 148, 136, 0.15);
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-weight: 500;
      color: #0D9488;
      font-size: 14px;
    }

    .language-trigger:hover {
      background: rgba(13, 148, 136, 0.12);
      border-color: rgba(13, 148, 136, 0.25);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(13, 148, 136, 0.15);
    }

    .language-flag {
      font-size: 18px;
      line-height: 1;
    }

    .language-name {
      font-weight: 600;
      max-width: 80px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .dropdown-arrow {
      font-size: 18px;
      color: #0D9488;
      transition: transform 0.2s ease;
    }

    .language-trigger:hover .dropdown-arrow {
      transform: rotate(180deg);
    }

    .language-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 8px;
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 40px -8px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.04);
      overflow: hidden;
      min-width: 260px;
      z-index: 1001;
      animation: slideDown 0.2s ease;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .language-dropdown-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px 20px;
      background: linear-gradient(135deg, #F5FFFA 0%, #F9FAFB 100%);
      border-bottom: 1px solid #F4F4F5;
      font-weight: 600;
      color: #0D9488;
      font-size: 14px;
    }

    .language-dropdown-header .custom-icon {
      font-size: 20px;
    }

    .language-list {
      max-height: 400px;
      overflow-y: auto;
      padding: 8px;
    }

    .language-option {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 12px 16px;
      border: none;
      background: none;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.15s ease;
      text-align: left;
      margin-bottom: 4px;
    }

    .language-option:hover {
      background: rgba(13, 148, 136, 0.06);
    }

    .language-option.active {
      background: rgba(13, 148, 136, 0.1);
    }

    .language-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .language-native-name {
      font-weight: 600;
      font-size: 15px;
      color: #18181B;
      direction: ltr;
    }

    .language-english-name {
      font-size: 12px;
      color: #71717A;
    }

    .language-check {
      color: #0D9488;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .language-check .custom-icon {
      font-size: 18px;
    }

    /* ==========================================================================
       Responsive Design
    ========================================================================== */

    @media (max-width: 1200px) {
      .nav-container {
        max-width: 100%;
        padding: 0 20px;
      }
    }

    @media (max-width: 1024px) {
      .nav-container {
        padding: 0 16px;
      }

      .brand-tagline {
        display: none;
      }

      .nav-link span {
        display: none;
      }

      .nav-link {
        padding: 10px 12px;
      }

      .nav-link::after {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .nav-toolbar {
        height: 56px;
        top: 36px;
      }

      .brand-name {
        font-size: 18px;
      }

      .brand-icon-wrapper {
        width: 38px;
        height: 38px;
      }

      .brand-icon {
        font-size: 20px;
      }

      .nav-links {
        gap: 2px;
      }

      .nav-link {
        padding: 8px 10px;
        border-radius: 8px;
      }

      .nav-link .custom-icon {
        font-size: 18px;
      }

      .banner-text {
        font-size: 12px;
      }

      .banner-btn {
        padding: 5px 10px;
        font-size: 11px;
      }
    }

    @media (max-width: 600px) {
      .emergency-banner {
        flex-wrap: wrap;
        justify-content: center;
        padding: 10px 16px;
        font-size: 12px;
        gap: 8px;
      }

      .banner-btn {
        margin-left: 0;
        margin-top: 2px;
        width: 100%;
        max-width: 200px;
      }

      .nav-toolbar {
        top: 48px;
      }

      .nav-container {
        padding: 0 12px;
      }

      .nav-brand {
        gap: 10px;
      }

      .brand-name {
        font-size: 17px;
      }
    }

    @media (max-width: 480px) {
      .nav-toolbar {
        top: 56px;
        height: 52px;
      }

      .emergency-banner {
        padding: 8px 12px;
        font-size: 11px;
      }

      .emergency-banner .custom-icon {
        font-size: 16px;
      }

      .banner-btn {
        max-width: 100%;
        font-size: 10px;
        padding: 4px 10px;
      }

      .nav-link {
        padding: 6px 8px;
      }
    }
  `]
})
export class NavigationComponent implements OnInit {
  currentUser: User | null = null;
  showEmergencyBanner = true;
  showUserMenu = false;
  showLanguageMenu = false;
  currentLanguage: string = 'en';
  
  languages: Language[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    // Load saved language from localStorage or default to English
    this.loadSavedLanguage();
    
    // Subscribe to user changes
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  private loadSavedLanguage(): void {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && this.languages.some(lang => lang.code === savedLanguage)) {
      this.currentLanguage = savedLanguage;
    } else {
      // Default to English if no saved language or invalid
      this.currentLanguage = 'en';
      localStorage.setItem('selectedLanguage', 'en');
    }
    this.translate.use(this.currentLanguage);
  }

  getCurrentLanguage(): Language | undefined {
    return this.languages.find(lang => lang.code === this.currentLanguage);
  }

  toggleLanguageMenu(): void {
    this.showLanguageMenu = !this.showLanguageMenu;
    // Close user menu when opening language menu
    if (this.showLanguageMenu) {
      this.showUserMenu = false;
    }
  }

  switchLanguage(language: Language): void {
    this.currentLanguage = language.code;
    this.translate.use(language.code);
    localStorage.setItem('selectedLanguage', language.code);
    this.showLanguageMenu = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    
    // Close language dropdown when clicking outside
    if (!target.closest('.language-switcher')) {
      this.showLanguageMenu = false;
    }
    
    // Close user menu when clicking outside
    if (!target.closest('.nav-user')) {
      this.showUserMenu = false;
    }
  }

  getUserInitials(): string {
    if (!this.currentUser?.name) return 'U';
    const names = this.currentUser.name.split(' ');
    return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    // Close language menu when opening user menu
    if (this.showUserMenu) {
      this.showLanguageMenu = false;
    }
  }

  closeUserMenu(): void {
    this.showUserMenu = false;
  }

  getEmergencyHelp(): void {
    window.open('tel:911', '_self');
  }

  logout(): void {
    this.authService.logout();
    this.showUserMenu = false;
    this.router.navigate(['/login']);
  }
}
