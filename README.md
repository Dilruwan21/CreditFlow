# LoanPulse - Intelligent Loan Origination Dashboard

![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.0-06B6D4?style=for-the-badge&logo=tailwind-css)

A modern, responsive dashboard built to streamline and visualize the loan origination pipeline. LoanPulse provides financial professionals with AI-powered insights and real-time management tools for borrower applications.

![Dashboard Preview](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=LoanPulse+Dashboard+Preview) <!-- Replace with actual screenshot -->

## ✨ Features

- **Borrower Pipeline Management**: Visualize applications in `New`, `In Review`, and `Approved` stages with interactive tabs.
- **AI Explainability**: Get automated flags for risks like income inconsistency and high debt-to-income ratios.
- **Detailed Borrower Profiles**: View comprehensive client information, loan summaries, and contact details.
- **Broker Analytics**: Track key performance metrics (deals, approval rate, pending amount).
- **Interactive Workflow**: Perform actions like requesting documents, sending to valuers, and approving loans directly from the UI.
- **Fully Responsive**: Optimized for both desktop and mobile devices.
- **Live Actions**: Real-time feedback with loading states and success/error messages.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with functional components & hooks
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN/UI (built on Radix UI)
- **Icons**: Lucide React
- **Build Tool**: Vite (or Create React App)

## 📦 Installation & Setup

Follow these steps to get the project running locally:

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd loanpulse-dashboard
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Install Required Dependencies**
    The project requires these key packages. Run this command to install them all:
    ```bash
    npm install lucide-react class-variance-authority clsx tailwind-merge @radix-ui/react-accordion @radix-ui/react-tabs @radix-ui/react-switch @radix-ui/react-label @radix-ui/react-checkbox @radix-ui/react-radio-group
    ```

4.  **Start the Development Server**
    ```bash
    npm run dev
    # or if using Create React App:
    npm start
    ```
5.  **Open your browser** and navigate to `http://localhost:3000` (or the port shown in your terminal).

## 🔧 Key Dependencies

### Main Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react` & `react-dom` | ^18.2.0 | Core framework |
| `typescript` | ^5.0.0 | Type checking |
| `tailwindcss` | ^3.3.0 | Utility-first CSS |
| `lucide-react` | ^0.263.1 | Icon library |

### UI & Component Dependencies (ShadCN/UI)
| Package | Purpose |
| :--- | :--- |
| `@radix-ui/react-accordion` | Collapsible sections (AI Explainability) |
| `@radix-ui/react-tabs` | Pipeline tabs (New, In Review, Approved) |
| `@radix-ui/react-switch` | Toggle components |
| `@radix-ui/react-label` | Accessibility for form labels |
| `@radix-ui/react-checkbox` | Checkbox inputs |
| `@radix-ui/react-radio-group` | Radio button group (F-SANATISED section) |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Building and styling UI components |

## 🏗️ Project Structure
src/
├── components/ # React components
│ ├── ui/ # Reusable ShadCN/UI components (Button, Card, etc.)
│ ├── Header.tsx
│ ├── Dashboard.tsx
│ ├── BorrowerPipeline.tsx
│ ├── BorrowerDetail.tsx
│ └── BrokerOverview.tsx
├── services/
│ └── mockApi.ts # Simulated API calls and data
├── types/
│ └── index.ts # TypeScript type definitions
├── App.tsx
└── main.tsx

text

## 🚀 What I've Built

This project is a fully functional front-end dashboard that includes:

1.  **A complete layout** with a header (search, notifications) and a responsive 3-column main area.
2.  **Borrower Pipeline (Left Panel)**: A tabbed interface using ShadCN's `Tabs` component to filter borrowers by status. Each borrower is displayed in a interactive card.
3.  **Borrower Detail View (Middle Panel)**: A detailed view that updates in real-time when a borrower is selected. It includes:
    - Client header with status badge.
    - AI Explainability accordion with checkboxes and action buttons (`Request Documents`, `Send to Valuer`, `Approve`).
    - Loan summary in a clean grid layout.
    - An `Escalate to Credit Committee` button.
4.  **Broker Overview (Right Panel)**: Displays broker stats and a contact button group, followed by the onboarding workflow steps.
5.  **Live Interactions**: Buttons trigger simulated API calls with loading spinners and success/error feedback messages.
6.  **Fake API Layer** (`mockApi.ts`): A complete mock API that returns promise-based data for all necessary endpoints, mimicking a real backend.

## 📞 API Endpoints (Mocked)

The `services/mockApi.ts` file implements the following endpoints:
- `GET /api/borrowers/pipeline` - Fetches all borrowers categorized by status.
- `GET /api/borrowers/{id}` - Fetches details for a specific borrower.
- `POST /api/borrowers/{id}/request-documents` - Simulates requesting documents.
- `POST /api/borrowers/{id}/send-valuer` - Simulates sending a case to a valuer.
- `POST /api/borrowers/{id}/approve` - Simulates loan approval.
- `GET /api/broker/{id}` - Fetches broker information.
- `GET /api/onboarding/workflow` - Fetches the onboarding steps.

## 🚦 Available Scripts

In the project directory, you can run:

- `npm run dev` - Runs the app in development mode.
- `npm run build` - Builds the app for production.
- `npm run preview` - Previews the production build locally.
- `npm run lint` - Runs ESLint for code quality checking.

## 📱 Responsive Design

The layout uses Tailwind CSS's responsive utilities:
- Single column on mobile devices.
- Three-column grid (`grid-cols-1 lg:grid-cols-4`) on large desktop screens.

---
**Built with modern web technologies to demonstrate a clean, maintainable, and user-friendly frontend architecture.**
