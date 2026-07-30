import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})

export class HistoryComponent implements OnInit {
  history: any[] = [];
  loading = true;
  expandedIndex: number | null = null;



  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadDiagnoses();
  }

  loadDiagnoses(): void {
    this.loading = true;
    this.patientService.getDiagnoses().subscribe({
      next: (data) => {
        this.history = data || [];
        this.history.sort((a, b) => {

          const timeA = a?.timestamp ? new Date(a.timestamp).getTime() : 0;
          const timeB = b?.timestamp ? new Date(b.timestamp).getTime() : 0;
          return timeB - timeA;
        });
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.history = [];
      }

    });
  }

  refreshHistory(): void {
    this.loadDiagnoses();
  }

  toggleCard(index: number): void {
    this.expandedIndex = this.expandedIndex === index ? null : index;
  }


  formatDay(timestamp: Date | string | undefined): string {
    if (!timestamp) return '--';
    return new Date(timestamp).getDate().toString();
  }

  formatMonth(timestamp: Date | string | undefined): string {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleDateString('en-US', { month: 'short' });
  }

  formatTime(timestamp: Date | string | undefined): string {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatRelativeDate(timestamp: Date | string | undefined): string {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  }

  getRiskClass(probability: number | undefined): string {
    if (probability === undefined || probability === null) return 'low';
    if (probability < 40) return 'low';
    if (probability < 70) return 'medium';
    return 'high';
  }

  // Helper methods for new template
  getPrimaryCondition(item: any): string {
    if (!item?.diagnosis?.conditions || item.diagnosis.conditions.length === 0) {
      return 'General Checkup';
    }
    return item.diagnosis.conditions[0]?.name || 'Unknown Condition';
  }

  getPrimaryProbability(item: any): number {
    if (!item?.diagnosis?.conditions || item.diagnosis.conditions.length === 0) {
      return 0;
    }
    return item.diagnosis.conditions[0]?.probability || 0;
  }

  getSymptomsCount(item: any): number {
    return item?.symptoms?.length || item?.diagnosis?.symptoms?.length || 0;
  }

  getSymptoms(item: any): string[] {
    return item?.symptoms || item?.diagnosis?.symptoms || [];
  }

  getConditions(item: any): any[] {
    return item?.diagnosis?.conditions || [];
  }

  getConditionRiskClass(condition: any): string {
    const prob = condition?.probability || 0;
    if (prob < 40) return 'low';
    if (prob < 70) return 'medium';
    return 'high';
  }

  getOverallRisk(item: any): string {
    const conditions = this.getConditions(item);
    if (conditions.length === 0) return 'low';
    
    const severities = conditions.map((c: any) => c?.severity || 'low');
    if (severities.includes('critical')) return 'critical';
    if (severities.includes('high')) return 'high';
    if (severities.includes('medium')) return 'medium';
    return 'low';
  }

  getConfidence(item: any): number {
    const conditions = this.getConditions(item);
    if (conditions.length === 0) return 0;
    
    const avg = conditions.reduce((sum: number, c: any) => sum + (c?.probability || 0), 0) / conditions.length;
    return Math.round(avg);
  }

  getReportId(item: any): string {
    const timestamp = item?.timestamp || item?.createdAt || new Date();
    const date = new Date(timestamp);
    return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}-${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}`;
  }

  getRiskIcon(item: any): string {
    const risk = this.getOverallRisk(item);
    switch (risk) {
      case 'critical': return '🔴';
      case 'high': return '⚠️';
      case 'medium': return '⚡';
      default: return '✓';
    }
  }

  getHighRiskCount(): number {
    return this.history.filter(item => {
      const conditions = this.getConditions(item);
      return conditions.some((c: any) => (c?.probability || 0) >= 70);
    }).length;
  }

  getLastDiagnosisDays(): number {
    if (this.history.length === 0) return 0;
    const lastDate = new Date(this.history[0]?.timestamp || this.history[0]?.createdAt);
    const now = new Date();
    const diff = Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  }

  viewDetails(item: any): void {
    // Navigate to detailed view or show modal
    console.log('View details:', item);
  }

  downloadReport(item: any): void {
    // Generate and download PDF report
    const reportData = {
      date: this.formatDate(item?.timestamp),
      condition: this.getPrimaryCondition(item),
      symptoms: this.getSymptoms(item),
      conditions: this.getConditions(item),
      risk: this.getOverallRisk(item)
    };
    
    // Create a simple text report for download
    const reportText = `
MEDICAL DIAGNOSIS REPORT
=========================
Date: ${reportData.date}
Primary Condition: ${reportData.condition}
Risk Level: ${reportData.risk.toUpperCase()}

Symptoms Analyzed:
${reportData.symptoms.map((s: string) => `- ${s}`).join('\n')}

Conditions Found:
${reportData.conditions.map((c: any) => `- ${c?.name || 'Unknown'} (${c?.probability || 0}% probability)`).join('\n')}

Generated by AI Medical Diagnosis System
    `.trim();
    
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagnosis-report-${this.getReportId(item)}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  deleteDiagnosis(item: any, index: number): void {
    if (confirm('Are you sure you want to delete this diagnosis?')) {
      // Remove from local array
      this.history.splice(index, 1);
      // TODO: Call API to delete from server
      console.log('Deleted diagnosis:', item);
    }
  }

  private formatDate(timestamp: any): string {
    if (!timestamp) return 'Unknown';
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
