import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

@Component({
  selector: 'app-home',
  template: `
    <div class="home-container">
      <!-- Navigation Bar -->
      <nav class="navbar">
        <div class="nav-container">
          <div class="nav-logo">
            <span class="logo-icon">⟨/⟩</span>
            <span class="logo-text">MedAI</span>
          </div>
          <div class="nav-actions">
            <button class="nav-link" (click)="goToLogin()">Sign in</button>
            <button class="btn-primary" (click)="goToRegister()">Get started</button>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-bg-glow"></div>
        <div class="hero-container">
          <div class="hero-content">
            <div class="trust-indicators">
              <span class="indicator">
                <span class="indicator-icon">✓</span>
                HIPAA compliant
              </span>
              <span class="indicator">
                <span class="indicator-icon">✓</span>
                Physician reviewed
              </span>
            </div>
            <h1 class="hero-title">
              Clinical AI for<br />
              <span class="title-accent">modern healthcare</span>
            </h1>
            <p class="hero-subtitle">
              Get evidence-based diagnostic support powered by machine learning.
              Reviewed by certified professionals.
            </p>
            <div class="hero-actions">
              <button class="btn-primary btn-lg" (click)="goToLogin()">
                Start diagnosis
                <span class="btn-arrow">→</span>
              </button>
              <button class="btn-secondary btn-lg" (click)="goToRegister()">
                Create account
              </button>
            </div>
          </div>
          <div class="hero-visual">
            <div class="diagnostic-card">
              <div class="card-header">
                <div class="card-status">
                  <span class="status-dot"></span>
                  Analysis in progress
                </div>
              </div>
              <div class="card-body">
                <div class="symptom-input">
                  <label>Primary symptoms</label>
                  <div class="symptom-tags">
                    <span class="tag">Headache</span>
                    <span class="tag">Fatigue</span>
                    <span class="tag">Fever</span>
                  </div>
                </div>
                <div class="condition-output">
                  <div class="condition-item">
                    <span class="condition-name">Upper respiratory infection</span>
                    <span class="condition-score">87%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width: 87%"></div>
                  </div>
                  <div class="condition-item secondary">
                    <span class="condition-name">Viral syndrome</span>
                    <span class="condition-score">12%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill secondary" style="width: 12%"></div>
                  </div>
                </div>
                <div class="card-footer">
                  <span class="disclaimer">For informational purposes only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <div class="container">
          <div class="section-header">
            <h2>Built for clinical decision support</h2>
            <p>Enterprise-grade tools designed for healthcare professionals and patients</p>
          </div>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <h3>Rapid analysis</h3>
              <p>Process symptom patterns against clinical databases in seconds.</p>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3>Clinical accuracy</h3>
              <p>Models trained on peer-reviewed medical literature and case studies.</p>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <h3>Data protection</h3>
              <p>Enterprise encryption with full HIPAA compliance and audit logging.</p>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
              </div>
              <h3>Evidence-based</h3>
              <p>Recommendations grounded in current clinical guidelines and research.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works Section -->
      <section class="how-it-works-section">
        <div class="container">
          <div class="section-header">
            <h2>Workflow</h2>
            <p>Simple three-step process for diagnostic support</p>
          </div>
          <div class="steps">
            <div class="step">
              <div class="step-number">01</div>
              <div class="step-content">
                <h3>Input symptoms</h3>
                <p>Describe symptoms or select from our clinical checklist.</p>
              </div>
              <div class="step-line"></div>
            </div>
            <div class="step">
              <div class="step-number">02</div>
              <div class="step-content">
                <h3>AI analysis</h3>
                <p>System cross-references patterns against medical databases.</p>
              </div>
              <div class="step-line"></div>
            </div>
            <div class="step">
              <div class="step-number">03</div>
              <div class="step-content">
                <h3>Review results</h3>
                <p>Receive probabilistic assessment with clinical references.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section class="testimonials-section">
        <div class="container">
          <div class="section-header">
            <h2>Clinical feedback</h2>
            <p>Trusted by healthcare professionals and patients</p>
          </div>
          <div class="testimonials-grid">
            <div class="testimonial-card">
              <div class="testimonial-stars">
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <div class="quote">
                "The diagnostic suggestions have helped identify patterns I might have otherwise missed. A valuable second opinion tool."
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">DR</div>
                <div class="author-info">
                  <strong>Dr. Rachel Moore</strong>
                  <span>Internal Medicine, Seattle</span>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="testimonial-stars">
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <div class="quote">
                "Quick and professional. The results gave me clear next steps for my recovery without unnecessary worry."
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">JM</div>
                <div class="author-info">
                  <strong>James Mitchell</strong>
                  <span>Patient, London</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="cta-container">
          <div class="cta-content">
            <h2>Integrate clinical AI into your practice</h2>
            <p>Get started with evidence-based diagnostic support today.</p>
            <div class="cta-actions">
              <button class="btn-primary btn-lg" (click)="goToLogin()">
                Start free evaluation
              </button>
              <button class="btn-secondary btn-lg" (click)="goToRegister()">
                Create account
              </button>
            </div>
            <div class="cta-note">
              No credit card required. Free tier available.
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <div class="footer-glow-line"></div>
        <div class="footer-container">
          <div class="footer-main">
            <div class="footer-brand fade-in-section">
              <div class="nav-logo">
                <span class="logo-icon">⟨/⟩</span>
                <span class="logo-text">MedAI</span>
              </div>
              <p class="brand-description">Clinical decision support powered by artificial intelligence.</p>
            </div>
            <div class="footer-links-wrapper fade-in-section">
              <div class="footer-links">
                <div class="link-group">
                  <h4>Product</h4>
                  <a class="footer-link"><span class="link-text">Features</span><span class="link-underline"></span></a>
                  <a class="footer-link"><span class="link-text">Documentation</span><span class="link-underline"></span></a>
                  <a class="footer-link"><span class="link-text">API reference</span><span class="link-underline"></span></a>
                </div>
                <div class="link-group">
                  <h4>Company</h4>
                  <a class="footer-link"><span class="link-text">About</span><span class="link-underline"></span></a>
                  <a class="footer-link"><span class="link-text">Clinical advisory board</span><span class="link-underline"></span></a>
                  <a class="footer-link"><span class="link-text">Contact</span><span class="link-underline"></span></a>
                </div>
                <div class="link-group">
                  <h4>Legal</h4>
                  <a class="footer-link"><span class="link-text">Privacy policy</span><span class="link-underline"></span></a>
                  <a class="footer-link"><span class="link-text">Terms of service</span><span class="link-underline"></span></a>
                  <a class="footer-link"><span class="link-text">HIPAA notice</span><span class="link-underline"></span></a>
                </div>
              </div>
            </div>
          </div>
          <div class="footer-bottom fade-in-section">
            <p class="copyright">&copy; {{ currentYear }} MedAI. All rights reserved.</p>
            <p class="footer-disclaimer">MedAI is a clinical decision support tool. Not a substitute for professional medical advice.</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .home-container {
      min-height: 100vh;
      background: #ffffff;
      color: #1f2937;
      line-height: 1.6;
      position: relative;
      overflow-x: hidden;
    }

    /* Navigation */
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(13, 148, 136, 0.08);
      z-index: 1000;
      padding: 1rem 0;
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .logo-icon {
      font-family: 'SF Mono', 'Monaco', 'Inconsolata', monospace;
      font-size: 1.25rem;
      font-weight: 700;
      color: #0d9488;
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1f2937;
      letter-spacing: -0.025em;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .nav-link {
      background: none;
      border: none;
      font-size: 0.875rem;
      font-weight: 500;
      color: #6b7280;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .nav-link:hover {
      color: #1f2937;
    }

    .btn-primary {
      background: linear-gradient(135deg, #6C63FF 0%, #3A86FF 100%);
      color: #ffffff;
      border: none;
      padding: 0.625rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 600;
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(108, 99, 255, 0.3);
      position: relative;
      overflow: hidden;
    }

    .btn-primary::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: left 0.5s ease;
    }

    .btn-primary:hover {
      transform: scale(1.05);
      box-shadow: 0 8px 30px rgba(108, 99, 255, 0.5);
    }

    .btn-primary:hover::before {
      left: 100%;
    }

    .btn-secondary {
      background: transparent;
      color: #ffffff;
      border: 2px solid rgba(255, 255, 255, 0.5);
      padding: 0.625rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .btn-secondary::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
      transition: left 0.5s ease;
    }

    .btn-secondary:hover {
      border-color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.05);
      box-shadow: 0 8px 30px rgba(255, 255, 255, 0.2);
    }

    .btn-secondary:hover::before {
      left: 100%;
    }

    .btn-lg {
      padding: 1rem 2.5rem;
      font-size: 1rem;
      border-radius: 50px;
    }

    .btn-arrow {
      margin-left: 0.5rem;
      transition: transform 0.2s ease;
      display: inline-block;
    }

    .btn-primary:hover .btn-arrow {
      transform: translateX(4px);
    }

    /* Hero Section */
    .hero-section {
      position: relative;
      padding: 10rem 2rem 8rem;
      background: linear-gradient(135deg, #5f2eea 0%, #2563eb 50%, #9333ea 100%);
      overflow: hidden;
    }

    .hero-section::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle at 30% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 40%),
                  radial-gradient(circle at 70% 80%, rgba(37, 99, 235, 0.3) 0%, transparent 40%),
                  radial-gradient(circle at 50% 50%, rgba(95, 46, 234, 0.2) 0%, transparent 50%);
      animation: floatGradient 12s ease-in-out infinite;
      pointer-events: none;
    }

    .hero-section::after {
      content: '';
      position: absolute;
      top: 20%;
      left: 30%;
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
      filter: blur(60px);
      animation: pulseGlow 8s ease-in-out infinite;
      pointer-events: none;
    }

    @keyframes floatGradient {
      0%, 100% {
        transform: translate(0, 0) rotate(0deg);
      }
      25% {
        transform: translate(2%, 2%) rotate(1deg);
      }
      50% {
        transform: translate(0, 4%) rotate(0deg);
      }
      75% {
        transform: translate(-2%, 2%) rotate(-1deg);
      }
    }

    @keyframes pulseGlow {
      0%, 100% {
        opacity: 0.6;
        transform: scale(1);
      }
      50% {
        opacity: 1;
        transform: scale(1.1);
      }
    }

    .hero-bg-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80%;
      height: 80%;
      background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }

    .hero-container {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .trust-indicators {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }

    .indicator {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: #6b7280;
      background: #ffffff;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      border: 1px solid #e5e7eb;
    }

    .indicator-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      background: #ecfdf5;
      color: #0d9488;
      border-radius: 50%;
      font-size: 0.7rem;
      font-weight: 700;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.1;
      color: #ffffff;
      letter-spacing: -0.03em;
      margin-bottom: 1.5rem;
      animation: fadeInUp 0.8s ease-out forwards;
      opacity: 0;
      text-shadow: 0 2px 20px rgba(255, 255, 255, 0.1);
    }

    .title-accent {
      background: linear-gradient(135deg, #a5b4fc 0%, #60a5fa 50%, #c4b5fd 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      position: relative;
      text-shadow: none;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hero-subtitle {
      font-size: 1.125rem;
      color: rgba(255, 255, 255, 0.85);
      margin-bottom: 2rem;
      max-width: 480px;
      line-height: 1.7;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    /* Hero Visual - Diagnostic Card */
    .hero-visual {
      display: flex;
      justify-content: flex-end;
    }

    .diagnostic-card {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 16px;
      padding: 1.5rem;
      width: 100%;
      max-width: 420px;
      box-shadow: 
        0 20px 50px rgba(108, 99, 255, 0.15),
        0 4px 24px rgba(0, 0, 0, 0.08),
        0 0 0 1px rgba(108, 99, 255, 0.08);
    }

    .card-header {
      padding-bottom: 1rem;
      border-bottom: 1px solid #f3f4f6;
      margin-bottom: 1rem;
    }

    .card-status {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.8125rem;
      color: #6b7280;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      background: #10b981;
      border-radius: 50%;
      animation: pulse-dot 2s infinite;
    }

    @keyframes pulse-dot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(1.1); }
    }

    .card-body {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .symptom-input label {
      display: block;
      font-size: 0.75rem;
      font-weight: 500;
      color: #9ca3af;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.75rem;
    }

    .symptom-tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .tag {
      padding: 0.375rem 0.75rem;
      background: #f0fdfa;
      border-radius: 4px;
      font-size: 0.8125rem;
      color: #0d9488;
      font-weight: 500;
    }

    .condition-output {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .condition-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .condition-item.secondary {
      opacity: 0.7;
    }

    .condition-name {
      font-size: 0.875rem;
      font-weight: 500;
      color: #374151;
    }

    .condition-score {
      font-size: 0.875rem;
      font-weight: 600;
      color: #0d9488;
    }

    .progress-track {
      height: 4px;
      background: #e5e7eb;
      border-radius: 2px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #0d9488, #14b8a6);
      border-radius: 2px;
      transition: width 0.6s ease;
    }

    .progress-fill.secondary {
      background: #9ca3af;
    }

    .card-footer {
      padding-top: 1rem;
      margin-top: 1rem;
      border-top: 1px solid #f3f4f6;
    }

    .disclaimer {
      font-size: 0.75rem;
      color: #9ca3af;
    }

    /* Sections */
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-header h2 {
      font-size: 2rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.75rem;
      letter-spacing: -0.025em;
    }

    .section-header p {
      font-size: 1rem;
      color: #6b7280;
      max-width: 600px;
      margin: 0 auto;
    }

    /* Features Section */
    .features-section {
      position: relative;
      padding: 6rem 0;
      background: linear-gradient(135deg, #f3f0ff 0%, #eef2ff 100%);
    }

    .features-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.3), transparent);
    }

    .features-section::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.3), transparent);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    .feature-card {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(99, 102, 241, 0.15);
      border-radius: 18px;
      padding: 2rem;
      transition: all 0.3s ease;
      box-shadow: 0 15px 40px rgba(79, 70, 229, 0.08);
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 25px 50px rgba(79, 70, 229, 0.15);
      border-color: rgba(99, 102, 241, 0.25);
    }

    .feature-icon {
      width: 52px;
      height: 52px;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
      color: #ffffff;
      box-shadow: 
        0 4px 12px rgba(99, 102, 241, 0.35),
        0 0 0 1px rgba(139, 92, 246, 0.1);
    }

    .feature-card h3 {
      font-size: 1.25rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 0.75rem;
      letter-spacing: -0.025em;
    }

    .feature-card p {
      font-size: 0.9375rem;
      color: #6b7280;
      line-height: 1.7;
    }

    /* How It Works Section */
    .how-it-works-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
      position: relative;
      overflow: hidden;
    }

    .how-it-works-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent);
    }

    .how-it-works-section::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent);
    }

    .how-it-works-section .section-header h2 {
      color: #ffffff;
    }

    .how-it-works-section .section-header p {
      color: rgba(255, 255, 255, 0.7);
    }

    .steps {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3rem;
      position: relative;
    }

    .steps::before {
      content: '';
      position: absolute;
      top: 40px;
      left: 15%;
      right: 15%;
      height: 2px;
      background: linear-gradient(90deg, 
        rgba(99, 102, 241, 0.3), 
        rgba(139, 92, 246, 0.6) 50%, 
        rgba(168, 85, 247, 0.3));
      z-index: 0;
    }

    @keyframes flowGradient {
      0% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
      100% {
        background-position: 0% 50%;
      }
    }

    .step {
      position: relative;
      padding: 2.5rem 2rem;
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      transition: all 0.3s ease;
      z-index: 1;
    }

    .step:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(139, 92, 246, 0.4);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    .step-number {
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 1.5rem;
      box-shadow: 
        0 4px 16px rgba(99, 102, 241, 0.5),
        0 0 0 2px rgba(139, 92, 246, 0.3);
      position: relative;
    }

    .step-number::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.4), rgba(139, 92, 246, 0.4));
      z-index: -1;
      filter: blur(8px);
      opacity: 0.6;
    }

    .step-content h3 {
      font-size: 1.375rem;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 0.75rem;
      letter-spacing: -0.025em;
    }

    .step-content p {
      font-size: 0.9375rem;
      color: rgba(255, 255, 255, 0.7);
      line-height: 1.7;
    }

    /* Testimonials Section */
    .testimonials-section {
      position: relative;
      padding: 6rem 0;
      background: linear-gradient(135deg, #f9faff 0%, #f3f4ff 100%);
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }

    .testimonial-card {
      background: #ffffff;
      border-radius: 20px;
      padding: 2.5rem;
      box-shadow: 
        0 20px 50px rgba(79, 70, 229, 0.08),
        0 4px 12px rgba(0, 0, 0, 0.03);
      transition: all 0.3s ease;
    }

    .testimonial-card:hover {
      transform: scale(1.02);
      box-shadow: 
        0 25px 60px rgba(79, 70, 229, 0.12),
        0 8px 20px rgba(0, 0, 0, 0.05);
    }

    .testimonial-stars {
      display: flex;
      gap: 0.25rem;
      margin-bottom: 1.5rem;
    }

    .star-icon {
      width: 22px;
      height: 22px;
      background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #fcd34d 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      filter: drop-shadow(0 1px 2px rgba(251, 191, 36, 0.3));
    }

    .quote {
      font-size: 1rem;
      color: #374151;
      line-height: 1.8;
      margin-bottom: 1.5rem;
      font-style: normal;
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .author-avatar {
      width: 52px;
      height: 52px;
      background: linear-gradient(135deg, #6C63FF 0%, #8B85FF 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      font-weight: 600;
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(108, 99, 255, 0.3);
    }

    .author-info {
      display: flex;
      flex-direction: column;
    }

    .author-info strong {
      font-size: 1rem;
      font-weight: 600;
      color: #1f2937;
      letter-spacing: -0.025em;
    }

    .author-info span {
      font-size: 0.875rem;
      color: #6b7280;
      margin-top: 0.25rem;
    }

    /* CTA Section */
    .cta-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      position: relative;
      overflow: hidden;
    }

    .cta-section::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
      animation: ctaGlow 8s ease-in-out infinite;
      pointer-events: none;
    }

    @keyframes ctaGlow {
      0%, 100% {
        opacity: 0.5;
        transform: translate(-50%, -50%) scale(1);
      }
      50% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.1);
      }
    }

    .cta-container {
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
      position: relative;
      z-index: 1;
    }

    .cta-content {
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 24px;
      padding: 4rem 3rem;
      box-shadow: 
        0 25px 60px rgba(0, 0, 0, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }

    .cta-content h2 {
      font-size: 2.5rem;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 1rem;
      letter-spacing: -0.025em;
      text-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }

    .cta-content p {
      font-size: 1.125rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 2.5rem;
      line-height: 1.7;
    }

    .cta-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .cta-actions .btn-primary {
      background: #ffffff;
      color: #7c3aed;
      font-weight: 600;
      box-shadow: 
        0 4px 15px rgba(255, 255, 255, 0.3),
        0 0 0 1px rgba(255, 255, 255, 0.1);
      position: relative;
      overflow: hidden;
    }

    .cta-actions .btn-primary::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.1), transparent);
      transition: left 0.5s ease;
    }

    .cta-actions .btn-primary:hover {
      transform: scale(1.05);
      box-shadow: 
        0 8px 30px rgba(255, 255, 255, 0.4),
        0 0 0 1px rgba(255, 255, 255, 0.2);
    }

    .cta-actions .btn-primary:hover::before {
      left: 100%;
    }

    .cta-actions .btn-secondary {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.3);
      backdrop-filter: blur(10px);
    }

    .cta-actions .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(255, 255, 255, 0.5);
      transform: scale(1.05);
      box-shadow: 0 8px 30px rgba(255, 255, 255, 0.2);
    }

    .cta-note {
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.7);
    }

    /* Footer */
    .footer {
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%);
      color: #ffffff;
      padding: 0;
      position: relative;
      overflow: hidden;
    }

    .footer-glow-line {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent);
      box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
    }

    .footer-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 4rem 3rem 2rem;
      position: relative;
      z-index: 1;
    }

    .footer-main {
      display: grid;
      grid-template-columns: 1.2fr 2fr;
      gap: 5rem;
      margin-bottom: 3.5rem;
    }

    .footer-brand .nav-logo {
      margin-bottom: 1.25rem;
    }

    .footer-brand .logo-icon {
      font-family: 'SF Mono', 'Monaco', 'Inconsolata', monospace;
      font-size: 1.5rem;
      font-weight: 700;
      color: #a78bfa;
      text-shadow: 0 0 20px rgba(167, 139, 250, 0.5);
    }

    .footer-brand .logo-text {
      font-size: 1.5rem;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: -0.025em;
    }

    .brand-description {
      color: #c4b5fd;
      font-size: 0.9375rem;
      margin-top: 1.25rem;
      max-width: 320px;
      line-height: 1.7;
    }

    .footer-links-wrapper {
      padding-top: 0.5rem;
    }

    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3.5rem;
    }

    .link-group h4 {
      font-size: 0.8125rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 1.5rem;
      color: #ffffff;
    }

    .footer-link {
      display: flex;
      align-items: center;
      position: relative;
      color: #a78bfa;
      text-decoration: none;
      font-size: 0.9375rem;
      margin-bottom: 0.875rem;
      cursor: pointer;
      transition: color 0.3s ease;
      padding: 0.25rem 0;
    }

    .link-text {
      position: relative;
      z-index: 1;
    }

    .link-underline {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 1px;
      background: linear-gradient(90deg, #a78bfa, #c4b5fd);
      transition: width 0.3s ease;
      box-shadow: 0 0 8px rgba(167, 139, 250, 0.6);
    }

    .footer-link:hover {
      color: #ffffff;
    }

    .footer-link:hover .link-underline {
      width: 100%;
    }

    .footer-bottom {
      padding-top: 2.5rem;
      border-top: 1px solid rgba(139, 92, 246, 0.2);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .copyright {
      font-size: 0.875rem;
      color: #a78bfa;
    }

    .footer-disclaimer {
      margin-top: 0;
      font-size: 0.8125rem;
      color: #7c3aed;
      max-width: none;
    }

    /* Fade-in animation for footer sections */
    .fade-in-section {
      opacity: 0;
      transform: translateY(20px);
      animation: fadeInUp 0.6s ease-out forwards;
    }

    .fade-in-section:nth-child(1) {
      animation-delay: 0.1s;
    }

    .fade-in-section:nth-child(2) {
      animation-delay: 0.2s;
    }

    .fade-in-section:nth-child(3) {
      animation-delay: 0.3s;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .hero-container {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .hero-visual {
        justify-content: center;
      }

      .hero-content {
        text-align: center;
      }

      .hero-subtitle {
        margin-left: auto;
        margin-right: auto;
      }

      .hero-actions {
        justify-content: center;
      }

      .trust-indicators {
        justify-content: center;
      }

      .steps {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .step {
        padding-right: 0;
        text-align: center;
      }

      .step:not(:last-child) .step-line {
        display: none;
      }

      .footer-main {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .footer-links {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .navbar {
        padding: 0.75rem 0;
      }

      .nav-container {
        padding: 0 1rem;
      }

      .hero-section {
        padding: 6rem 1rem 4rem;
      }

      .hero-title {
        font-size: 2.25rem;
      }

      .trust-indicators {
        flex-direction: column;
        gap: 0.75rem;
      }

      .hero-actions {
        flex-direction: column;
      }

      .btn-primary, .btn-secondary {
        width: 100%;
        justify-content: center;
      }

      .diagnostic-card {
        max-width: 100%;
      }

      .container {
        padding: 0 1rem;
      }

      .section-header h2 {
        font-size: 1.75rem;
      }

      .cta-content {
        padding: 2.5rem 1.5rem;
      }

      .cta-actions {
        flex-direction: column;
      }

      .footer-links {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .testimonials-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 1.875rem;
      }

      .section-header h2 {
        font-size: 1.5rem;
      }

      .cta-content h2 {
        font-size: 1.5rem;
      }
    }
  `],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('staggerFade', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(15px)' }),
          stagger('0.08s', [
            animate('0.4s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class HomeComponent {
  currentYear = new Date().getFullYear();

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
