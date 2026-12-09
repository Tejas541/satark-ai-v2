\# SATARK AI — Intelligent Digital Fraud Protection



\*\*Detect. Understand. Protect.\*\*



SATARK AI is an AI-powered digital fraud protection platform designed to help individuals identify suspicious messages, potentially malicious URLs, phishing attempts, financial scams and social engineering threats.



The platform combines contextual AI analysis, rule-based risk assessment, URL threat verification, multilingual assistance and actionable cyber safety guidance.



\## Key Features



\### 1. Intelligent Scam Detection

\- Suspicious message and URL analysis.

\- Contextual AI-powered risk assessment.

\- Rule-based fallback detection engine.

\- Risk scores, confidence levels and evidence-based explanations.

\- Actionable safety recommendations.



\### 2. URL Threat Verification

\- Google Safe Browsing integration.

\- Misleading subdomain detection.

\- Shortened URL detection.

\- Raw IP address detection.

\- Explicit verification availability status.



\### 3. SATARK Saathi — AI Safety Companion

\- Gemini-powered conversational cyber safety assistant.

\- English, Hindi and Marathi support.

\- Context-aware follow-up conversations.

\- Knowledge-based FAQ routing.

\- Emergency fraud response guidance.

\- Voice input and text-to-speech support, subject to browser capabilities.

\- Best-effort sensitive credential redaction before assistant AI requests.

\- Independent language settings and conversation history.



\### 4. Learn

\- Cyber fraud awareness modules.

\- Practical scam examples.

\- Common warning signs.

\- Preventive safety measures.



\### 5. Report

\- Guided cyber fraud reporting assistance.

\- Emergency and precautionary guidance.

\- Evidence preservation checklist.

\- Indian cybercrime helpline: 1930.

\- National Cyber Crime Reporting Portal: https://cybercrime.gov.in



\### 6. History

\- Saved scam analysis results.

\- Previous assessment review.

\- Locally stored assistant conversations.

\- History management and deletion.



\## System Architecture



```text

&#x20;                 USER

&#x20;                   |

&#x20;          React Web Interface

&#x20;                   |

&#x20;          Node.js / Express API

&#x20;                   |

&#x20;      +------------+------------+

&#x20;      |                         |

&#x20; Scam Analysis             SATARK Saathi

&#x20;      |                         |

&#x20; Structured AI             Emergency Rules

&#x20; Contextual Fallback       Knowledge Base

&#x20; URL Verification          Privacy Filtering

&#x20;      |                    Gemini AI

&#x20;      |                         |

&#x20;      +------------+------------+

&#x20;                   |

&#x20;      Results \& Safety Guidance

```



The scam analysis pipeline uses structured AI assessment with a contextual rule-based fallback. URL candidates are additionally checked through Google Safe Browsing when available.



SATARK Saathi combines predefined knowledge, emergency guidance and conversational AI to provide accessible digital safety assistance.



\## Risk Classification



| Risk Score | Risk Level |

|---|---|

| 0–20 | Low |

| 21–49 | Suspicious |

| 50–74 | High |

| 75–100 | Critical |



Risk scores are heuristic assessments, not guarantees of safety or confirmed fraud.



\## Technology Stack



| Layer | Technology |

|---|---|

| Frontend | React, TypeScript, Vite |

| Styling | Tailwind CSS |

| Backend | Node.js, Express |

| AI Integration | Google Gemini, Claude integration |

| Detection | Contextual rule-based risk engine |

| URL Verification | Google Safe Browsing API |

| Voice | Web Speech API and audio transcription integration |

| Local Persistence | Browser Local Storage |

| Testing | Vitest |

| Version Control | Git and GitHub |



\## Project Structure



```text

satark-ai-v2/

├── src/

│   ├── components/

│   │   └── assistant/

│   ├── screens/

│   ├── data/

│   ├── lib/

│   └── assets/

├── server/

│   ├── \_core/

│   ├── assistant.ts

│   ├── scam-analysis.ts

│   ├── safe-browsing.ts

│   └── routers.ts

├── shared/

├── tests/

├── server.ts

├── vite.config.ts

├── package.json

└── README.md

```



The repository also retains legacy Expo application files and supporting infrastructure. The current demonstration focuses on the React web application.



\## Getting Started



\### Prerequisites



\- Node.js

\- npm

\- Gemini API key

\- Google Safe Browsing API key for external URL threat verification



\### Installation



```bash

git clone https://github.com/Tejas541/satark-ai-v2.git

cd satark-ai-v2

npm install

```



\### Environment Configuration



Create a `.env` file in the project root.



```env

GEMINI\_API\_KEY=your\_gemini\_api\_key

SAFE\_BROWSING\_API\_KEY=your\_safe\_browsing\_api\_key

```



Refer to `.env.example` for additional configuration options.



Never commit actual API credentials to version control.



\### Run Locally



Start the backend:



```bash

npm run dev

```



In a separate terminal, start the frontend:



```bash

npx vite --host 0.0.0.0

```



Open:



```text

http://localhost:3001

```



The development backend runs on port 3000.



\### Validation and Build



```bash

npm run check

npm run test

npm run build

```



\## Testing Results



Latest local validation:



| Validation | Result |

|---|---|

| TypeScript check | Passed |

| Automated tests passed | 123 |

| Automated tests failed | 0 |

| Automated tests skipped | 2 |

| Production frontend build | Passed |



Testing covers scam analysis, structured AI integration, URL deception, Safe Browsing resilience, assistant functionality, voice functionality, reporting guidance, language isolation and history persistence.



\## Privacy and Security



\- Saved web application history is stored in browser local storage.

\- AI-powered features may involve server-side and external AI processing.

\- SATARK Saathi implements best-effort sensitive credential filtering.

\- External URL verification depends on provider availability.

\- Users should never submit confidential passwords, OTPs, PINs or banking credentials.



\## Current Limitations



\- The system is a functional prototype, not a certified cybersecurity product.

\- Risk assessments may produce false positives or false negatives.

\- Some deceptive URLs may receive a low risk score despite detected warning signs.

\- External AI and threat verification services depend on network connectivity and API availability.

\- Sensitive-data filtering is not comprehensive.

\- Native Marathi speech synthesis depends on available device and browser voices.

\- Independent real-world user validation and comprehensive security auditing are pending.

\- SATARK AI provides reporting guidance but does not directly file complaints, freeze accounts or recover lost funds.



\## Future Roadmap



\- Improved URL deception detection and risk calibration.

\- Hybrid offline scam detection.

\- Enhanced multilingual voice assistance.

\- Expanded real-world evaluation datasets.

\- Improved mobile application integration.

\- Privacy and security hardening.

\- Production deployment and scalability.



\## Developer



\*\*Tejas\*\*



Artificial Intelligence and Data Science Engineering Student



GitHub: https://github.com/Tejas541



\## Disclaimer



SATARK AI is an educational and assistive digital safety platform. It does not guarantee fraud prevention, URL safety or financial recovery.



For suspected financial cyber fraud in India, contact your bank through its official channels, call 1930 and visit https://cybercrime.gov.in.

