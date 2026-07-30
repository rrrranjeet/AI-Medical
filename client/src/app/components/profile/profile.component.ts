import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService, User } from '../../services/auth.service';
import { PatientService } from '../../services/patient.service';

interface Country {
  name: string;
  code: string;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})

export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  user: User | null = null;
  saving = false;
  lastUpdated = new Date();
  profilePhoto: string | null = null;

  countries: Country[] = [
    { name: 'India', code: '+91' },
    { name: 'United States', code: '+1' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'Canada', code: '+1' },
    { name: 'Australia', code: '+61' },
    { name: 'Germany', code: '+49' },
    { name: 'France', code: '+33' },
    { name: 'Japan', code: '+81' },
    { name: 'China', code: '+86' },
    { name: 'Brazil', code: '+55' }
  ];

  selectedCountry: string = '+91';

  get phoneErrorMessage(): string {
    const phone = this.profileForm.get('phone')?.value || '';
    const phoneRegex = /^\d+$/;
    
    if (!phone) return '';
    if (!phoneRegex.test(phone)) return 'Phone must contain only digits';
    
    const len = phone.length;
    if (this.selectedCountry === '+91' || this.selectedCountry === '+1') {
      return len !== 10 ? 'Must be exactly 10 digits' : '';
    }
    if (this.selectedCountry === '+44') {
      return (len < 10 || len > 11) ? 'Must be 10-11 digits' : '';
    }
    return '';
  }

  get isPhoneValid(): boolean {
    const phone = this.profileForm.get('phone')?.value || '';
    if (!phone) return true;
    if (!/^\d+$/.test(phone)) return false;
    
    const len = phone.length;
    if (this.selectedCountry === '+91' || this.selectedCountry === '+1') {
      return len === 10;
    }
    if (this.selectedCountry === '+44') {
      return len >= 10 && len <= 11;
    }
    return true;
  }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private patientService: PatientService
  ) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: [null, [Validators.min(1), Validators.max(150)]],
      gender: [''],
      phone: [''],
      medicalHistory: [''],
      allergies: [''],
      currentMedications: ['']
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.user = this.authService.currentUserValue;
    
    if (this.user) {
      this.profileForm.patchValue({
        name: this.user.name,
        email: this.user.email,
        age: this.user.age,
        gender: this.user.gender
      });

      // Load additional profile data
      this.patientService.getProfile().subscribe({
        next: (profile) => {
          this.profileForm.patchValue({
            phone: profile.phone || '',
            medicalHistory: profile.medicalHistory?.join(', ') || '',
            allergies: profile.allergies?.join(', ') || '',
            currentMedications: profile.currentMedications?.join(', ') || ''
          });
        },
        error: (error) => {
          console.error('Failed to load profile:', error);
        }
      });
    }
  }

  updateProfile(): void {
    if (this.profileForm.invalid) return;

    this.saving = true;
    const formValue = this.profileForm.value;

    // Convert comma-separated strings to arrays
    const profileData = {
      ...formValue,
      medicalHistory: formValue.medicalHistory ? formValue.medicalHistory.split(',').map((item: string) => item.trim()) : [],
      allergies: formValue.allergies ? formValue.allergies.split(',').map((item: string) => item.trim()) : [],
      currentMedications: formValue.currentMedications ? formValue.currentMedications.split(',').map((item: string) => item.trim()) : []
    };

    this.patientService.updateProfile(profileData).subscribe({
      next: () => {
        this.saving = false;
        this.lastUpdated = new Date();
        this.showToast('Profile updated successfully!', 'success');
      },
      error: (error) => {
        this.saving = false;
        this.showToast('Failed to update profile', 'error');
        console.error('Profile update error:', error);
      }
    });
  }

  resetForm(): void {
    this.loadUserProfile();
    this.showToast('Form reset to original values', 'info');
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'N/A';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        this.profilePhoto = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  removePhoto(): void {
    this.profilePhoto = null;
  }
}
