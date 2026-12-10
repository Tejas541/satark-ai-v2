
<div align="center">

# 🛡️ SATARK AI

### Intelligent Digital Fraud Protection

**Detect. Understand. Protect.**

An AI-powered digital safety platform designed to help individuals identify, understand and respond to digital fraud, phishing and social engineering threats.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

![Tests](https://img.shields.io/badge/Tests-123_Passed-success)
![Build](https://img.shields.io/badge/Build-Passing-success)
![Languages](https://img.shields.io/badge/Languages-English%20%7C%20Hindi%20%7C%20Marathi-orange)
![Status](https://img.shields.io/badge/Status-Functional_Prototype-orange)

[Overview](#-overview) •
[Features](#-core-features) •
[Architecture](#-system-architecture) •
[Installation](#-getting-started) •
[Testing](#-testing--validation) •
[Roadmap](#-roadmap)

</div>

---

## 🎯 Overview

Digital fraud is increasingly exploiting human trust through deceptive messages, phishing links, impersonation and financial manipulation.

SATARK AI combines contextual artificial intelligence, rule-based risk assessment, external URL threat verification and multilingual assistance into a unified digital safety platform.

The objective is to help users make informed decisions before interacting with potentially fraudulent content and provide actionable guidance when fraud occurs.

### Our Approach

| Detect | Understand | Protect |
|:---:|:---:|:---:|
| Identify suspicious patterns and potential threats | Explain risks in accessible language | Provide actionable safety and reporting guidance |

---

## ✨ Core Features

### 🔍 Intelligent Scam Detection

- Contextual AI-powered message analysis.
- Suspicious URL and phishing detection.
- Rule-based fallback risk engine.
- Risk scores and confidence levels.
- Evidence-based explanations.
- Actionable safety recommendations.

### 🔗 URL Threat Verification

- Google Safe Browsing integration.
- Misleading subdomain detection.
- Shortened URL identification.
- Raw IP address detection.
- Explicit verification availability status.
- Contextual URL risk assessment.

### 🤖 SATARK Saathi

A conversational AI safety companion designed to make cybersecurity guidance accessible to everyday users.

| Capability | Description |
|---|---|
| Conversational AI | Gemini-powered contextual assistance |
| Multilingual Support | English, Hindi and Marathi |
| Knowledge Base | Predefined cybersecurity FAQs |
| Emergency Response | Rule-based fraud emergency guidance |
| Voice Interaction | Browser-dependent speech recognition and synthesis |
| Privacy Filtering | Best-effort sensitive credential redaction |
| Conversation Context | Context-aware follow-up responses |
| Language Isolation | Independent assistant language preferences |
| History | Locally saved assistant conversations |

### 📚 Learn

- Cyber fraud awareness modules.
- Practical scam examples.
- Common warning signs.
- Preventive safety measures.

### 🚨 Report

- Guided cyber fraud reporting assistance.
- Emergency response recommendations.
- Evidence preservation checklist.
- National Cybercrime Helpline — **1930**
- Official reporting portal — [cybercrime.gov.in](https://cybercrime.gov.in)

### 🕒 History

- Saved scam analysis results.
- Previous assessment review.
- Locally stored assistant conversations.
- History management and deletion.

---

## 🏗 System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Web Interface]
    B --> C[Node.js / Express API]

    C --> D[Scam Analysis Engine]
    C --> E[SATARK Saathi]

    D --> F[Structured AI Assessment]
    D --> G[Contextual Rule-Based Fallback]
    D --> H[Google Safe Browsing]

    E --> I[Emergency Rules]
    E --> J[Knowledge Base]
    E --> K[Privacy Filtering]
    K --> L[Gemini AI]

    F --> M[Risk Assessment]
    G --> M
    H --> M

    I --> N[Safety Guidance]
    J --> N
    L --> N

    M --> O[User Interface]
    N --> O
```

<details>
<summary><b>Scam Detection Pipeline</b></summary>

<br>

1. Receive suspicious text or URL.
2. Perform structured AI assessment.
3. Validate the generated analysis.
4. Use contextual rule-based analysis when AI assessment fails.
5. Extract meaningful URL candidates.
6. Perform external threat verification when available.
7. Combine available evidence.
8. Return risk classification and safety recommendations.

</details>

<details>
<summary><b>SATARK Saathi Pipeline</b></summary>

<br>

1. Receive user query and selected language.
2. Evaluate predefined emergency fraud patterns.
3. Search the cybersecurity knowledge base.
4. Apply sensitive-data filtering before external AI requests.
5. Generate contextual assistance using Gemini when required.
6. Return localized guidance and relevant application actions.

</details>

---

## 📊 Risk Classification

| Risk Score | Classification | Indicator |
|:---:|:---:|:---:|
| 0–20 | Low | 🟢 |
| 21–49 | Suspicious | 🟡 |
| 50–74 | High | 🟠 |
| 75–100 | Critical | 🔴 |

> Risk scores are heuristic assessments. A low score does not guarantee safety, and a high score does not independently confirm fraud.

---

## 💻 Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| Artificial Intelligence | Google Gemini, Claude integration |
| Risk Assessment | Contextual rule-based engine |
| Threat Intelligence | Google Safe Browsing API |
| Voice Interaction | Web Speech API, audio transcription integration |
| Local Persistence | Browser Local Storage |
| Mobile Prototype | Expo, React Native WebView |
| Testing | Vitest |
| Version Control | Git, GitHub |

---

## 📂 Project Structure

<details>
<summary><b>Expand repository structure</b></summary>

<br>

```text
satark-ai-v2/
│
├── src/
│   ├── components/
│   │   └── assistant/
│   ├── screens/
│   ├── data/
│   ├── lib/
│   └── assets/
│
├── server/
│   ├── _core/
│   ├── assistant.ts
│   ├── scam-analysis.ts
│   ├── safe-browsing.ts
│   └── routers.ts
│
├── shared/
├── tests/
├── server.ts
├── vite.config.ts
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

The repository also retains legacy Expo application files and supporting infrastructure.

</details>

---


## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Git
- Google Gemini API key
- Google Safe Browsing API key (for external URL verification)
- Expo Go (for mobile testing)

### 1. Clone the Repository

```bash
git clone https://github.com/Tejas541/satark-ai-v2.git
cd satark-ai-v2
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
SAFE_BROWSING_API_KEY=your_safe_browsing_api_key
```

Refer to `.env.example` for additional configuration options.

> Never commit actual API credentials to version control.

---

### 🖥️ Option A — Run as a Web Application

#### Terminal 1 — Start the Backend

```bash
npm run dev
```

#### Terminal 2 — Start the Frontend

```bash
npx vite --host 0.0.0.0
```

#### Access the Application

| Service | Address |
|---|---|
| Frontend | http://localhost:3001 |
| Backend | http://localhost:3000 |

Open the frontend URL in your browser to access SATARK AI.

---

### 📱 Option B — Run on a Mobile Device

SATARK AI supports mobile testing through Expo Go using a React Native WebView-based implementation.

#### Step 1 — Install Expo Go

- [Android — Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- [iOS — App Store](https://apps.apple.com/app/expo-go/id982107779)

#### Step 2 — Connect to the Same Network

Ensure that your computer and mobile device are connected to the same Wi-Fi network.

#### Step 3 — Identify Your Local IP Address

On Windows:

```powershell
ipconfig
```

Identify the IPv4 address of your active network adapter.


#### Step 4 — Configure the Mobile WebView

Add your computer's local IPv4 address to the `.env` file:

```env
EXPO_PUBLIC_WEB_URL=http://YOUR_LOCAL_IP:3001
```

Restart the Expo development server after updating the environment variable.

#### Step 5 — Start the Required Services

**Terminal 1 — Backend**

```bash
npm run dev
```

**Terminal 2 — Frontend**

```bash
npx vite --host 0.0.0.0
```

**Terminal 3 — Expo Development Server**

```bash
npm run mobile -- --clear
```

#### Step 6 — Launch SATARK AI

1. Open Expo Go on your mobile device.
2. Scan the QR code displayed in the terminal.
3. Wait for the application to load.
4. Explore SATARK AI on your smartphone.

> Keep all three development servers running during mobile testing.

---

### 🧪 Validation and Build

```bash
npm run check
npm run test
npm run build
```

| Command | Purpose |
|---|---|
| `npm run check` | TypeScript validation |
| `npm run test` | Automated software testing |
| `npm run build` | Production frontend build |
| `npm run dev` | Backend development server |
| `npm run mobile` | Expo mobile development server |

---

### ⚠️ Development Notes

- The mobile implementation currently uses React Native WebView.
- Mobile testing requires network access to the running frontend and backend.
- Voice functionality depends on browser and device capabilities.
- Expo Go compatibility depends on the installed Expo SDK version.
- The current implementation is a functional prototype, not a standalone production Android or iOS application.


---

## 🧪 Testing & Validation

<div align="center">

| Validation | Result |
|---|:---:|
| TypeScript Validation | ✅ Passed |
| Automated Tests Passed | 123 |
| Automated Tests Failed | 0 |
| Automated Tests Skipped | 2 |
| Production Frontend Build | ✅ Passed |

</div>

### Validation Coverage

- Scam analysis and risk classification.
- Structured AI integration.
- URL deception detection.
- Safe Browsing resilience.
- Contextual fallback behavior.
- SATARK Saathi functionality.
- Emergency response guidance.
- Voice interaction.
- Multilingual language isolation.
- Reporting guidance.
- History persistence.

### Run Validation Locally

```bash
npm run check
npm run test
npm run build
```

> Automated test results demonstrate tested software behavior, not real-world fraud detection accuracy.

---

## 🔐 Privacy & Security

SATARK AI incorporates privacy-conscious design principles while acknowledging the limitations of external AI processing.

- Saved web application history is stored in browser local storage.
- AI-powered features may involve server-side and external provider processing.
- SATARK Saathi applies best-effort sensitive credential filtering before external AI requests.
- URL verification depends on external provider availability.
- Users should never submit confidential passwords, OTPs, PINs or banking credentials.

---

## ⚠️ Current Limitations

<details>
<summary><b>View technical and operational limitations</b></summary>

<br>

- SATARK AI is a functional prototype, not a certified cybersecurity product.
- Risk assessments may produce false positives and false negatives.
- Some deceptive URLs may receive low risk scores despite detected warning signs.
- External AI and threat verification depend on network and provider availability.
- Sensitive-data filtering is not comprehensive.
- Marathi speech synthesis depends on available device and browser voices.
- The mobile prototype uses a WebView-based implementation.
- Independent real-world user validation is pending.
- Comprehensive security auditing and production deployment are pending.
- Reporting guidance does not directly file complaints, freeze accounts or recover funds.

</details>

---

## 🗺 Roadmap

### Phase 1 — Core Platform

- [x] Contextual scam analysis
- [x] Rule-based fallback engine
- [x] URL threat verification
- [x] Multilingual AI assistant
- [x] Emergency fraud guidance
- [x] Local history management
- [x] Automated software validation

### Phase 2 — Intelligence, Reliability & Accessibility

- [ ] Integration of supervised ML models for scam classification
- [ ] Training and evaluation on labelled fraud datasets
- [ ] Hybrid detection combining ML, LLMs and rule-based analysis
- [ ] NLP-based phishing and social engineering detection
- [ ] Improved URL deception detection and risk calibration
- [ ] Reduction of false positives and false negatives
- [ ] Lightweight ML models for offline scam detection
- [ ] Enhanced multilingual voice assistance
- [ ] Improved mobile application integration
- [ ] Model evaluation using precision, recall, F1-score and accuracy

### Phase 3 — Production Readiness

- [ ] Independent user validation
- [ ] Comprehensive security auditing
- [ ] Privacy and security hardening
- [ ] Production infrastructure
- [ ] Scalability and performance optimization

---

## 👨‍💻 Developer

<div align="center">

### Tejas

Artificial Intelligence & Data Science Engineering Student

Building AI-powered solutions for real-world challenges.

[![GitHub](https://img.shields.io/badge/GitHub-Tejas541-181717?style=for-the-badge&logo=github)](https://github.com/Tejas541)

</div>

---

## 📋 Disclaimer

SATARK AI is an educational and assistive digital safety platform. It does not guarantee fraud prevention, URL safety or financial recovery.

Users should independently verify suspicious communications through official channels.

---

<div align="center">

### SATARK AI

**Technology for a safer digital future.**

Detect • Understand • Protect

</div>
