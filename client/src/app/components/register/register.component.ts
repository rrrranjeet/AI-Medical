import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface Country {
  code: string;
  name: string;
  flag: string;
  pattern: RegExp;
  placeholder: string;
  maxLength: number;
}

@Component({
  selector: 'app-register',
  template: `
    <div class="register-container">
      <!-- Floating blur circles for depth -->
      <div class="blur-circle blur-circle-1"></div>
      <div class="blur-circle blur-circle-2"></div>
      <div class="blur-circle blur-circle-3"></div>
      
      <div class="register-card">


        <div class="register-card-header">
          <div class="header-icon">🏥</div>
          <h1>Join AI Medical Diagnosis</h1>
          <p>Create your account to get started</p>
        </div>

        <div class="register-card-content">
          <!-- Profile Photo Upload Section -->
          <div class="profile-upload-section">
            <div 
              class="profile-avatar" 
              [class.has-image]="profileImage"
              (mouseenter)="isHovering = true"
              (mouseleave)="isHovering = false"
              (click)="triggerFileInput()">
              
              <!-- Image Preview -->
              <img 
                *ngIf="profileImage" 
                [src]="profileImage" 
                alt="Profile Photo" 
                class="avatar-image">
              
              <!-- Placeholder Icon -->
              <div *ngIf="!profileImage" class="avatar-placeholder">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              
              <!-- Camera Overlay -->
              <div class="camera-overlay">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                  <circle cx="12" cy="13" r="4"></circle>
                </svg>
              </div>
              
              <!-- Hover Overlay -->
              <div class="upload-overlay" *ngIf="isHovering">
                <span class="upload-text">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  Upload Photo
                </span>
              </div>
            </div>
            
            <!-- Hidden File Input -->
            <input 
              #fileInput
              type="file" 
              accept="image/*" 
              class="file-input"
              (change)="onFileSelected($event)">
          </div>

          <!-- Role Selection Toggle -->
          <div class="role-toggle-container">
            <label class="role-label">Select Your Role</label>
            <div class="role-toggle-wrapper">
              <button 
                type="button"
                class="role-toggle-btn"
                [class.active]="selectedRole === 'patient'"
                (click)="setRole('patient')">
                <span class="role-icon">👤</span>
                <span class="role-text">Patient</span>
              </button>
              <button 
                type="button"
                class="role-toggle-btn"
                [class.active]="selectedRole === 'doctor'"
                (click)="setRole('doctor')">
                <span class="role-icon">👨‍⚕️</span>
                <span class="role-text">Doctor</span>
              </button>
            </div>
          </div>

          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <div class="custom-form-field">
              <label class="custom-form-label">Full Name</label>
              <input 
                class="custom-form-input" 
                [class.error]="registerForm.get('name')?.invalid && registerForm.get('name')?.touched"
                formControlName="name" 
                placeholder="Enter your full name">
              <span class="custom-form-error" *ngIf="registerForm.get('name')?.invalid && registerForm.get('name')?.touched">
                Name is required
              </span>
            </div>

            <div class="custom-form-field">
              <label class="custom-form-label">Email</label>
              <input 
                class="custom-form-input" 
                [class.error]="registerForm.get('email')?.invalid && registerForm.get('email')?.touched"
                formControlName="email" 
                type="email" 
                placeholder="Enter your email">
              <span class="custom-form-error" *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched">
                <span *ngIf="registerForm.get('email')?.hasError('required')">Email is required</span>
                <span *ngIf="registerForm.get('email')?.hasError('email')">Please enter a valid email</span>
              </span>
            </div>

            <div class="custom-form-field">
              <label class="custom-form-label">Password</label>
              <input 
                class="custom-form-input" 
                [class.error]="registerForm.get('password')?.invalid && registerForm.get('password')?.touched"
                formControlName="password" 
                type="password" 
                placeholder="Enter your password">
              <span class="custom-form-error" *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched">
                <span *ngIf="registerForm.get('password')?.hasError('required')">Password is required</span>
                <span *ngIf="registerForm.get('password')?.hasError('minlength')">Password must be at least 6 characters</span>
              </span>
            </div>

            <!-- Phone Number with Country Selector -->
            <div class="custom-form-field">
              <label class="custom-form-label">Phone Number</label>
              <div class="phone-input-container" [class.error]="phoneInvalid">
                <!-- Country Code Selector -->
                <div class="country-select-wrapper">
                  <select 
                    class="country-select"
                    [class.error]="phoneInvalid"
                    formControlName="countryCode">
                    <option *ngFor="let country of countries" [value]="country.code">
                      {{ country.flag }} {{ country.code }}
                    </option>
                  </select>
                  <svg class="select-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
                
                <!-- Phone Input -->
                <input 
                  class="phone-input"
                  [class.error]="phoneInvalid"
                  formControlName="phone" 
                  type="tel"
                  [placeholder]="getSelectedCountryPlaceholder()"
                  (input)="onPhoneInput($event)"
                  (blur)="validatePhone()">
              </div>
              <span class="custom-form-error" *ngIf="phoneInvalid">
                {{ getPhoneErrorMessage() }}
              </span>
              <span class="custom-helper-text" *ngIf="!phoneInvalid && registerForm.get('phone')?.value">
                {{ getSelectedCountryName() }}
              </span>
            </div>

            <div class="form-row">
              <div class="custom-form-field">
                <label class="custom-form-label">Age</label>
                <input 
                  class="custom-form-input" 
                  [class.error]="registerForm.get('age')?.invalid && registerForm.get('age')?.touched"
                  formControlName="age" 
                  type="number" 
                  placeholder="Age">
                <span class="custom-form-error" *ngIf="registerForm.get('age')?.invalid && registerForm.get('age')?.touched">
                  Age is required
                </span>
              </div>

              <div class="custom-form-field">
                <label class="custom-form-label">Gender</label>
                <select 
                  class="custom-select" 
                  [class.error]="registerForm.get('gender')?.invalid && registerForm.get('gender')?.touched"
                  formControlName="gender">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                <span class="custom-form-error" *ngIf="registerForm.get('gender')?.invalid && registerForm.get('gender')?.touched">
                  Gender is required
                </span>
              </div>
            </div>

            <div class="form-row">
              <div class="custom-form-field">
                <label class="custom-form-label">Blood Group</label>
                <select 
                  class="custom-select" 
                  [class.error]="registerForm.get('bloodGroup')?.invalid && registerForm.get('bloodGroup')?.touched"
                  formControlName="bloodGroup">
                  <option value="">Select</option>
                  <option *ngFor="let bg of bloodGroups" [value]="bg">{{ bg }}</option>
                </select>
                <span class="custom-form-error" *ngIf="registerForm.get('bloodGroup')?.invalid && registerForm.get('bloodGroup')?.touched">
                  Blood group is required
                </span>
              </div>
            </div>

            <!-- Terms & Conditions Checkbox -->
            <div class="terms-container">
              <label class="terms-label">
                <input 
                  type="checkbox" 
                  class="terms-checkbox"
                  formControlName="acceptTerms">
                <span class="checkbox-custom">
                  <svg *ngIf="registerForm.get('acceptTerms')?.value" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span class="terms-text">
                  I agree to <a href="#" class="terms-link">Terms</a> & <a href="#" class="terms-link">Privacy Policy</a>
                </span>
              </label>
              <span class="custom-form-error" *ngIf="registerForm.get('acceptTerms')?.invalid && registerForm.get('acceptTerms')?.touched">
                You must accept the terms to continue
              </span>
            </div>

            <button
              type="submit" 
              class="submit-btn"
              [disabled]="registerForm.invalid || loading">
              <span class="spinner" *ngIf="loading"></span>
              <span *ngIf="!loading">Create Account</span>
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

          <div class="login-link">
            <p>Already have an account? 
              <a routerLink="/login">Sign in here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Full page container with gradient background */
    .register-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      position: relative;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #4f46e5 100%);
      overflow: hidden;
    }




    /* Floating blur circles for depth */
    .blur-circle {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.5;
      animation: float 8s ease-in-out infinite;
    }

    .blur-circle-1 {
      width: 400px;
      height: 400px;
      background: rgba(255, 255, 255, 0.1);
      top: -100px;
      left: -100px;
      animation-delay: 0s;
    }

    .blur-circle-2 {
      width: 300px;
      height: 300px;
      background: rgba(255, 255, 255, 0.08);
      bottom: -50px;
      right: -50px;
      animation-delay: -2s;
    }

    .blur-circle-3 {
      width: 200px;
      height: 200px;
      background: rgba(255, 255, 255, 0.06);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation-delay: -4s;
    }




    @keyframes float {
      0%, 100% {
        transform: translate(0, 0);
      }
      50% {
        transform: translate(30px, 30px);
      }
    }

    /* Glassmorphism register card */


    .register-card {
      max-width: 500px;
      width: 100%;
      position: relative;
      z-index: 10;
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 24px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.25);
    }



    .register-card-header {
      text-align: center;
      padding: 40px 32px 28px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }



    .header-icon {
      font-size: 48px;
      margin-bottom: 16px;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
    }



    .register-card-header h1 {
      color: white;
      margin-bottom: 8px;
      font-size: 26px;
      font-weight: 600;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }



    .register-card-header p {
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
      font-size: 15px;
    }



    .register-card-content {
      padding: 32px;
    }

    /* Profile Upload Section */
    .profile-upload-section {
      display: flex;
      justify-content: center;
      margin-bottom: 28px;
    }

    .profile-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      border: 3px solid rgba(255, 255, 255, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    }

    .profile-avatar:hover {
      transform: scale(1.05);
      border-color: rgba(255, 255, 255, 0.5);
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
    }

    .profile-avatar.has-image {
      border-color: rgba(255, 255, 255, 0.4);
    }

    .profile-avatar.has-image:hover {
      border-color: rgba(255, 255, 255, 0.6);
    }



    .avatar-placeholder {
      color: rgba(255, 255, 255, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .profile-avatar:hover .avatar-placeholder {
      color: rgba(255, 255, 255, 0.7);
    }



    .avatar-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      transition: all 0.3s ease;
    }

    .camera-overlay {
      position: absolute;
      bottom: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      background: rgba(79, 70, 229, 0.9);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.8);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      transition: all 0.3s ease;
    }

    .profile-avatar:hover .camera-overlay {
      background: rgba(79, 70, 229, 1);
      transform: scale(1.1);
    }



    .upload-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .upload-text {
      color: white;
      font-size: 13px;
      font-weight: 500;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }

    .file-input {
      display: none;
    }

    /* Form field styling */
    .custom-form-field {
      margin-bottom: 20px;
    }

    .custom-form-label {
      display: block;
      margin-bottom: 8px;
      color: rgba(255, 255, 255, 0.9);
      font-size: 14px;
      font-weight: 500;
    }


    .custom-form-input,
    .custom-select {
      width: 100%;
      padding: 14px 18px;
      font-size: 15px;
      color: white;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      outline: none;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }



    .custom-form-input::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }

    .custom-form-input:focus,
    .custom-select:focus {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.4);
      box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.1);
    }

    .custom-form-input.error,
    .custom-select.error {
      border-color: rgba(239, 68, 68, 0.6);
      background: rgba(239, 68, 68, 0.1);
    }


    .custom-select {
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.5)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 12px center;
      background-size: 18px;
    }

    .custom-select option {
      background: #1e1b4b;
      color: white;
      padding: 10px;
    }


    .custom-form-error {
      display: block;
      margin-top: 6px;
      color: #dc2626;
      font-size: 13px;
    }

    .custom-helper-text {
      display: block;
      margin-top: 6px;
      color: #94a3b8;
      font-size: 12px;
    }


    /* Phone Input Styles */
    .phone-input-container {
      display: flex;
      gap: 10px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      padding: 4px;
      transition: all 0.3s ease;
    }



    .phone-input-container:focus-within {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.4);
      box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.1);
    }

    .phone-input-container.error {
      border-color: rgba(239, 68, 68, 0.6);
      background: rgba(239, 68, 68, 0.1);
    }


    .country-select-wrapper {
      position: relative;
      width: 120px;
      flex-shrink: 0;
    }

    .country-select {
      width: 100%;
      height: 46px;
      padding: 10px 12px;
      font-size: 14px;
      color: white;
      background: rgba(255, 255, 255, 0.08);
      border: none;
      border-radius: 8px;
      cursor: pointer;
      appearance: none;
      outline: none;
    }

    .country-select:focus {
      background: rgba(255, 255, 255, 0.12);
    }

    .country-select option {
      background: #1e1b4b;
      color: white;
      padding: 10px;
      font-size: 14px;
    }

    .country-select.error {
      background: rgba(239, 68, 68, 0.1);
    }


    .select-arrow {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      color: rgba(255, 255, 255, 0.5);
      pointer-events: none;
    }


    .phone-input {
      flex: 1;
      padding: 14px 14px;
      font-size: 15px;
      color: white;
      background: transparent;
      border: none;
      border-radius: 8px;
      outline: none;
    }

    .phone-input::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }


    .phone-input.error {
      background: transparent;
    }


    /* Form row for age and gender */
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    /* Submit button */
    .submit-btn {
      width: 100%;
      height: 52px;
      font-size: 16px;
      font-weight: 600;
      margin-top: 24px;
      border: none;
      border-radius: 12px;
      color: white;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #4f46e5 100%);
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.4);
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(79, 70, 229, 0.5);
    }



    .submit-btn:active:not(:disabled) {
      transform: translateY(0);
    }

    .submit-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    /* Loading spinner */
    .spinner {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    /* Login link */
    .login-link {
      text-align: center;
      margin-top: 28px;
      padding-top: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .login-link p {
      color: rgba(255, 255, 255, 0.7);
      margin: 0;
      font-size: 14px;
    }

    .login-link a {
      color: #a5b4fc;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .login-link a:hover {
      color: white;
      text-decoration: underline;
    }




    /* Responsive adjustments */
    @media (max-width: 480px) {
      .register-card-content {
        padding: 24px;
      }

      .profile-avatar {
        width: 100px;
        height: 100px;
      }

      .avatar-placeholder svg {
        width: 40px;
        height: 40px;
      }

      .camera-overlay {
        width: 28px;
        height: 28px;
        bottom: 6px;
        right: 6px;
      }

      .camera-overlay svg {
        width: 16px;
        height: 16px;
      }

      .upload-text {
        font-size: 11px;
      }

      .upload-text svg {
        width: 14px;
        height: 14px;
      }

      .form-row {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .register-card-header h1 {
        font-size: 22px;
      }

      .register-card-header {
        padding: 30px 24px 22px;
      }

      .phone-input-container {
        gap: 8px;
        padding: 3px;
      }

      .country-select-wrapper {
        width: 100px;
      }

      .country-select {
        height: 44px;
        padding: 8px 10px;
        font-size: 13px;
      }

      .country-select option {
        font-size: 13px;
      }

      .phone-input {
        padding: 12px 10px;
        font-size: 14px;
      }

      .select-arrow {
        width: 14px;
        height: 14px;
      }
    }

    /* Role Toggle Styles */
    .role-toggle-container {
      margin-bottom: 28px;
      text-align: center;
    }

    .role-label {
      display: block;
      margin-bottom: 12px;
      color: rgba(255, 255, 255, 0.9);
      font-size: 14px;
      font-weight: 500;
    }


    .role-toggle-wrapper {
      display: flex;
      gap: 12px;
      justify-content: center;
    }

    .role-toggle-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      font-size: 15px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.7);
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .role-toggle-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }



    .role-toggle-btn.active {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      border-color: transparent;
      color: white;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.4);
      transform: translateY(-2px);
    }




    .role-icon {
      font-size: 20px;
    }

    .role-text {
      font-weight: 500;
    }

    @media (max-width: 480px) {
      .role-toggle-wrapper {
        gap: 8px;
      }

      .role-toggle-btn {
        padding: 10px 16px;
        font-size: 14px;
      }

      .role-icon {
        font-size: 18px;
      }
    }

    /* Terms & Conditions Checkbox Styles */
    .terms-container {
      margin-bottom: 20px;
    }

    .terms-label {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      cursor: pointer;
      color: rgba(255, 255, 255, 0.8);
      font-size: 14px;
      line-height: 1.5;
    }


    .terms-checkbox {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .checkbox-custom {
      width: 22px;
      height: 22px;
      min-width: 22px;
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      margin-top: 2px;
    }



    .checkbox-custom svg {
      opacity: 0;
      transform: scale(0.5);
      transition: all 0.2s ease;
    }

    .terms-checkbox:checked + .checkbox-custom {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      border-color: transparent;
    }


    .terms-checkbox:checked + .checkbox-custom svg {
      opacity: 1;
      transform: scale(1);
    }

    .terms-label:hover .checkbox-custom {
      border-color: rgba(255, 255, 255, 0.5);
    }


    .terms-text {
      flex: 1;
    }

    .terms-link {
      color: #a5b4fc;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s ease;
    }

    .terms-link:hover {
      color: white;
      text-decoration: underline;
    }




    @media (max-width: 480px) {
      .terms-label {
        font-size: 13px;
        gap: 10px;
      }

      .checkbox-custom {
        width: 20px;
        height: 20px;
        min-width: 20px;
      }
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
      background: rgba(255, 255, 255, 0.15);
    }

    .divider-text {
      padding: 0 16px;
      color: rgba(255, 255, 255, 0.5);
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
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }

    .social-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .google-btn {
      background: rgba(255, 255, 255, 0.08);
      color: white;
      border-color: rgba(255, 255, 255, 0.15);
    }

    .google-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }

    .github-btn {
      background: rgba(255, 255, 255, 0.08);
      color: white;
      border-color: rgba(255, 255, 255, 0.15);
    }

    .github-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.3);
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
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  profileImage: string | null = null;
  isHovering = false;
  phoneInvalid = false;
  phoneErrorMessage = '';
  selectedRole: string = 'patient';

  bloodGroups: string[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  countries: Country[] = [
    { 
      code: '+91', 
      name: 'India', 
      flag: '🇮🇳', 
      pattern: /^[6-9]\d{9}$/,
      placeholder: 'Enter mobile number',
      maxLength: 10
    },
    { 
      code: '+1', 
      name: 'United States', 
      flag: '🇺🇸', 
      pattern: /^\d{10}$/,
      placeholder: 'Enter phone number',
      maxLength: 10
    },
    { 
      code: '+44', 
      name: 'United Kingdom', 
      flag: '🇬🇧', 
      pattern: /^\d{10,11}$/,
      placeholder: 'Enter phone number',
      maxLength: 11
    },
    { 
      code: '+61', 
      name: 'Australia', 
      flag: '🇦🇺', 
      pattern: /^\d{9,10}$/,
      placeholder: 'Enter phone number',
      maxLength: 10
    },
    { 
      code: '+81', 
      name: 'Japan', 
      flag: '🇯🇵', 
      pattern: /^\d{10,11}$/,
      placeholder: 'Enter phone number',
      maxLength: 11
    },
    { 
      code: '+49', 
      name: 'Germany', 
      flag: '🇩🇪', 
      pattern: /^\d{10,11}$/,
      placeholder: 'Enter phone number',
      maxLength: 11
    },
    { 
      code: '+86', 
      name: 'China', 
      flag: '🇨🇳', 
      pattern: /^\d{11}$/,
      placeholder: 'Enter phone number',
      maxLength: 11
    },
    { 
      code: '+33', 
      name: 'France', 
      flag: '🇫🇷', 
      pattern: /^\d{9}$/,
      placeholder: 'Enter phone number',
      maxLength: 9
    },
    { 
      code: '+55', 
      name: 'Brazil', 
      flag: '🇧🇷', 
      pattern: /^\d{10,11}$/,
      placeholder: 'Enter phone number',
      maxLength: 11
    },
    { 
      code: '+82', 
      name: 'South Korea', 
      flag: '🇰🇷', 
      pattern: /^\d{10,11}$/,
      placeholder: 'Enter phone number',
      maxLength: 11
    }
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      countryCode: ['+91', [Validators.required]],
      phone: ['', [Validators.required]],
      age: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
      gender: ['', [Validators.required]],
      bloodGroup: ['', [Validators.required]],
      role: ['patient', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]]
    });
  }

  setRole(role: string): void {
    this.selectedRole = role;
    this.registerForm.patchValue({ role: role });
  }

  triggerFileInput(): void {
    const fileInput = document.querySelector('.file-input') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        this.showToast('Please select an image file', 'error');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.showToast('Image size must be less than 5MB', 'error');
        return;
      }

      // Read and preview the image
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        this.profileImage = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  getSelectedCountry(): Country {
    const countryCode = this.registerForm.get('countryCode')?.value || '+91';
    return this.countries.find(c => c.code === countryCode) || this.countries[0];
  }

  getSelectedCountryPlaceholder(): string {
    return this.getSelectedCountry().placeholder;
  }

  getSelectedCountryName(): string {
    return this.getSelectedCountry().name;
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // Remove non-digits
    
    const country = this.getSelectedCountry();
    if (value.length > country.maxLength) {
      value = value.substring(0, country.maxLength);
    }
    
    this.registerForm.patchValue({ phone: value });
    this.phoneInvalid = false;
    this.phoneErrorMessage = '';
  }

  validatePhone(): void {
    const phone = this.registerForm.get('phone')?.value;
    const country = this.getSelectedCountry();
    
    if (!phone) {
      this.phoneInvalid = true;
      this.phoneErrorMessage = 'Phone number is required';
    } else if (!country.pattern.test(phone)) {
      this.phoneInvalid = true;
      if (country.code === '+91') {
        this.phoneErrorMessage = 'Please enter a valid mobile number';
      } else {
        this.phoneErrorMessage = `Please enter a valid ${country.name} phone number`;
      }
    } else {
      this.phoneInvalid = false;
      this.phoneErrorMessage = '';
    }
  }

  getPhoneErrorMessage(): string {
    return this.phoneErrorMessage;
  }

  // Social Login Methods
  loginWithGoogle(): void {
    this.authService.loginWithGoogle();
  }

  loginWithGitHub(): void {
    this.authService.loginWithGitHub();
  }

  onSubmit(): void {
    // Validate phone before submission
    this.validatePhone();

    if (this.registerForm.valid && !this.phoneInvalid) {
      this.loading = true;
      const formData = this.registerForm.value;

      // Combine country code and phone number
      const fullPhoneNumber = `${formData.countryCode}${formData.phone}`;
      formData.phone = fullPhoneNumber;

      // Include profile image if uploaded
      if (this.profileImage) {
        formData.profileImage = this.profileImage;
      }

      this.authService.register(formData).subscribe({
        next: (response) => {
          this.loading = false;
          this.showToast('Registration successful!', 'success');
          
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.loading = false;
          const message = error.error?.error || 'Registration failed. Please try again.';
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
}
