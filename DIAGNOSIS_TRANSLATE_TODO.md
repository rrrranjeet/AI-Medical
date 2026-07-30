# TODO - Full Translation Support for Diagnosis Page

## Objective
Apply full translation support to the Diagnosis page by replacing all hardcoded English text with translation keys.

## Files to Modify
1. `client/src/app/components/diagnosis/diagnosis.component.ts`
2. `client/src/assets/i18n/en.json` (already has keys - verify completeness)
3. `client/src/assets/i18n/hi.json` (add missing keys)
4. `client/src/assets/i18n/mr.json` (add missing keys)
5. `client/src/assets/i18n/ta.json` (add missing keys)
6. `client/src/assets/i18n/te.json` (add missing keys)
7. `client/src/assets/i18n/bn.json` (add missing keys)
8. `client/src/assets/i18n/gu.json` (add missing keys)
9. `client/src/assets/i18n/kn.json` (add missing keys)

## Translation Keys to Add/Update

### Page Header Section
- [ ] `diagnosis.aiMedicalDiagnosis` - "AI Medical Diagnosis" (header title)
- [ ] `diagnosis.clinicalGradeAnalysis` - "Clinical-grade symptom analysis powered by advanced AI" (header subtitle)

### Symptom Selection Section
- [ ] `diagnosis.reportedSymptoms` - "Reported Symptoms"
- [ ] `diagnosis.symptomsSelected` - "{{ count }} selected"
- [ ] `diagnosis.clearAll` - "Clear all"

### Symptom Categories
- [ ] `diagnosis.symptomCategories.general` - "General Symptoms"
- [ ] `diagnosis.symptomCategories.respiratory` - "Respiratory Symptoms"
- [ ] `diagnosis.symptomCategories.cardiovascular` - "Cardiovascular Symptoms"
- [ ] `diagnosis.symptomCategories.gastrointestinal` - "Gastrointestinal Symptoms"
- [ ] `diagnosis.symptomCategories.neurological` - "Neurological Symptoms"
- [ ] `diagnosis.symptomCategories.skin` - "Skin Symptoms"
- [ ] `diagnosis.symptomCategories.eye` - "Eye Symptoms"
- [ ] `diagnosis.symptomCategories.ear` - "Ear Symptoms"
- [ ] `diagnosis.symptomCategories.urinary` - "Urinary Symptoms"
- [ ] `diagnosis.symptomCategories.reproductive` - "Reproductive Symptoms"

### Individual Symptoms (48 total)
**General (10):**
- [ ] Fever, Fatigue, Headache, Nausea, Vomiting, Dizziness, Loss of appetite, Weight loss, Weight gain, Sweating

**Respiratory (8):**
- [ ] Cough, Shortness of breath, Chest pain, Sore throat, Runny nose, Congestion, Wheezing, Chest tightness

**Cardiovascular (4):**
- [ ] Palpitations, Irregular heartbeat, Swelling in legs, High blood pressure

**Gastrointestinal (6):**
- [ ] Abdominal pain, Diarrhea, Constipation, Bloating, Acid reflux, Heartburn

**Neurological (7):**
- [ ] Numbness, Tingling, Muscle weakness, Tremors, Seizures, Memory problems, Confusion

**Skin (7):**
- [ ] Rash, Itching, Redness, Swelling, Bruising, Hair loss, Nail changes

**Eye (6):**
- [ ] Blurred vision, Eye pain, Eye redness, Eye itching, Sensitivity to light, Double vision

**Ear (3):**
- [ ] Ear pain, Hearing loss, Ringing in ears

**Urinary (5):**
- [ ] Frequent urination, Painful urination, Blood in urine, Incontinence, Urgency

**Reproductive (5):**
- [ ] Irregular periods, Heavy bleeding, Pain during intercourse, Erectile dysfunction, Infertility

### Action Buttons
- [ ] `diagnosis.generateClinicalReport` - "Generate Clinical Report"
- [ ] `diagnosis.analyzing` - "Analyzing..."

### Loading State
- [ ] `diagnosis.aiAnalysisProgress` - "AI Analysis in Progress"
- [ ] `diagnosis.processingSymptoms` - "Processing {{ count }} symptoms..."

### Clinical Report Header
- [ ] `diagnosis.clinicalDiagnosisReport` - "Clinical Diagnosis Report"
- [ ] `diagnosis.aiAssistedAnalysis` - "AI-Assisted Diagnostic Analysis"
- [ ] `diagnosis.reportId` - "Report ID"
- [ ] `diagnosis.analysisDate` - "Analysis Date"
- [ ] `diagnosis.symptomsAnalyzed` - "Symptoms Analyzed"

### Executive Summary
- [ ] `diagnosis.riskClassification` - "Risk Classification"
- [ ] `diagnosis.aiConfidence` - "AI Confidence"
- [ ] `diagnosis.conditionsFound` - "Conditions Found"

### Risk Levels
- [ ] `diagnosis.riskLevels.low` - "Low"
- [ ] `diagnosis.riskLevels.medium` - "Medium"
- [ ] `diagnosis.riskLevels.high` - "High"
- [ ] `diagnosis.riskLevels.critical` - "Critical"

### Report Sections
- [ ] `diagnosis.diagnosticFindings` - "Diagnostic Findings"
- [ ] `diagnosis.conditionsRankedByProbability` - "AI-analyzed conditions ranked by probability match"
- [ ] `diagnosis.probabilityMatch` - "Probability Match"
- [ ] `diagnosis.clinicalOverview` - "Clinical Overview"
- [ ] `diagnosis.recommendedClinicalActions` - "Recommended Clinical Actions"

### Physician Advisory
- [ ] `diagnosis.physicianAdvisory` - "Physician Advisory"
- [ ] `diagnosis.clinicalGuidance` - "Clinical guidance and recommendations"

### Advisory Types
- [ ] `diagnosis.advisoryTypes.warning` - "Warning"
- [ ] `diagnosis.advisoryTypes.caution` - "Caution"
- [ ] `diagnosis.advisoryTypes.info` - "Information"
- [ ] `diagnosis.advisoryTypes.recommendation` - "Recommendation"

### Advisory Priorities
- [ ] `diagnosis.advisoryPriorities.high` - "High"
- [ ] `diagnosis.advisoryPriorities.medium` - "Medium"
- [ ] `diagnosis.advisoryPriorities.low` - "Low"

### Report Actions
- [ ] `diagnosis.saveToMedicalHistory` - "Save to Medical History"
- [ ] `diagnosis.storePermanently` - "Permanently store this diagnosis in patient record"
- [ ] `diagnosis.copyClinicalSummary` - "Copy Clinical Summary"
- [ ] `diagnosis.exportSummary` - "Export diagnosis summary to clipboard"

### Report Navigation
- [ ] `diagnosis.fullReport` - "Full Report"
- [ ] `diagnosis.newAnalysis` - "New Analysis"

### Disclaimer
- [ ] `diagnosis.disclaimer` - "This AI-assisted diagnosis is provided for informational purposes only and should not replace professional medical advice, diagnosis, or treatment."

### Toast Messages
- [ ] `diagnosis.toasts.symptomsUnavailable` - "Live symptoms unavailable. Loaded offline list."
- [ ] `diagnosis.toasts.selectAtLeastOne` - "Please select at least one symptom"
- [ ] `diagnosis.toasts.failedToGetDiagnosis` - "Failed to get diagnosis"
- [ ] `diagnosis.toasts.diagnosisSaved` - "Diagnosis saved to medical history"
- [ ] `diagnosis.toasts.diagnosisAlreadySaved` - "Diagnosis already in medical history"
- [ ] `diagnosis.toasts.failedToSave` - "Failed to save diagnosis"
- [ ] `diagnosis.toasts.summaryCopied` - "Summary copied to clipboard"

## Implementation Steps
1. [ ] Update diagnosis.component.ts template with translation keys
2. [ ] Verify en.json has all required keys
3. [ ] Update hi.json with all diagnosis translation keys
4. [ ] Update mr.json with all diagnosis translation keys
5. [ ] Update ta.json with all diagnosis translation keys
6. [ ] Update te.json with all diagnosis translation keys
7. [ ] Update bn.json with all diagnosis translation keys
8. [ ] Update gu.json with all diagnosis translation keys
9. [ ] Update kn.json with all diagnosis translation keys
10. [ ] Test the application

## Rules
- Do NOT change layout
- Do NOT change design
- Do NOT change business logic
- Only replace hardcoded English text with translation keys
- Use translate pipe in HTML

