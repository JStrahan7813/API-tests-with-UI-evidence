Your markdown file is ready


```markdown
# Resilient Hybrid UI/API Playwright Framework

An innovative test automation suite designed to execute backend REST API CRUD transactions and instantly verify data mutations via full-page visual UI screenshots. Built specifically to handle complex, real-world web environments plagued by short-lived session security tokens and disruptive third-party script overlays.

## Features

* **Dynamic Auth & Session Interception:** Automatically orchestrates a real-time UI login, intercepts the live authorization token directly from the browser's `localStorage` heap, and dynamically injects it into subsequent background API request headers—eliminating `401 Unauthorized` flakiness from fast-expiring static tokens.
* **Hardened UI Engineering:** Bulletproofed against intrusive third-party cookie consent banners, marketing modals, and responsive layout shifting using programmatic layout locks (1280x720 viewport), rigid `data-testid` attribute targeting, and custom multi-selector pop-up dismissal triggers.
* **Automated Viewport Stabilization:** Implemented focus-driven element scrolling to automatically slide hidden form fields into the active printable view before interactions, ensuring consistent DOM interaction state and clipping-free screenshot artifacts.
* **Unified CRUD Lifecycle Validation:** Executes complete database mutations using rapid REST API payloads (built upon the [Notes API Endpoints](https://practice.expandtesting.com/notes/api/api-docs/#/Notes/post_notes)), and forces contextual frontend refreshes to capture step-by-step audit-ready visual `.png` confirmations of frontend-to-backend data synchronization.

## Installation

Follow these steps to configure your local environment and initialize the dependencies:

```bash
# Clone or navigate to your automation directory
cd C:\PlayWrightAutomation

# Install dependencies including Playwright test runner and dotEnv security extensions
npm install