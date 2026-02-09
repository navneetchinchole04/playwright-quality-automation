# Playwright Quality Automation Project

This project contains end-to-end automation tests for the **Quality Record module**
of a web-based Quality Management System (QMS) using **Playwright with TypeScript**.

It validates critical user workflows such as authentication and navigation to the
New Quality Record creation page.

---

## 🚀 Tech Stack

- Playwright
- TypeScript
- Node.js
- Playwright Test Runner

---

## 📂 Project Structure

Automation/
│
├── tests/
│ └── quality-record.spec.ts # Quality Record E2E test cases
│
├── playwright.config.ts # Playwright configuration
├── package.json # Project dependencies & scripts
├── .gitignore # Ignored files & folders
└── README.md


---

## ✅ Test Scenarios Covered

- User login with valid credentials
- Navigation to **New Quality Record** page
- Verification of successful page load using URL validation

---

## ▶️ How to Run the Tests

### 1. Install dependencies
```bash
npm install
```
2. Run all tests
npx playwright test

4. View test report
npx playwright show-report

---

⚙️ Configuration Notes

Base URL and browser settings are managed via playwright.config.ts

Sensitive data such as credentials should be stored securely (not committed)

🧪 Why Playwright?

Fast and reliable browser automation

Built-in test runner and assertions

Supports modern web applications

Ideal for regression and CI testing

📌 Future Enhancements

Page Object Model (POM) implementation

Data-driven testing

CI/CD integration using GitHub Actions

Cross-browser execution

---

👤 Author

Navneet

B.Tech – Electronics & Computer Engineering

QA Automation | Playwright | TypeScript
