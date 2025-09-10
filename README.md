
# Mini CRM - Frontend Assignment

This project is a responsive Mini CRM (Customer Relationship Management) application built with React, TypeScript, and Tailwind CSS. It was created as a frontend solution for the Dev Innovations Labs Full Stack Developer Assignment.

## Features

-   **Authentication (Mocked)**: Login and Registration pages. Application state is protected.
-   **Customer Management**:
    -   List customers with search and pagination.
    -   Add, Edit, and Delete customers.
    -   View detailed information for each customer.
-   **Lead Management**:
    -   View leads associated with each customer.
    -   Add, Edit, and Delete leads.
    -   Filter leads by their status.
-   **Reporting Dashboard**:
    -   At-a-glance view of key metrics.
    -   Pie chart displaying the distribution of leads by status.
    -   Bar chart showing the total value of leads per customer.
-   **Responsive Design**: The UI is optimized for both desktop and mobile devices.
-   **Modern UI/UX**: Clean, intuitive, and aesthetically pleasing interface.

## Tech Stack

-   **React 18**: Core UI library with modern features like Hooks.
-   **TypeScript**: For static typing and improved developer experience.
-   **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
-   **React Router (`HashRouter`)**: For client-side routing.
-   **Recharts**: A composable charting library for data visualization.
-   **React Hooks & Context API**: For state management.

## Backend Mock

This is a frontend-only application. All backend APIs are simulated in `services/mockApi.ts`. The "database" is stored in-memory and will reset every time the application is refreshed. It uses `setTimeout` to mimic network latency.

## Local Setup and Installation

Follow these steps to run the project on your local machine.

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm or yarn

### Installation Steps

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    This project uses `react-router-dom` for routing and `recharts` for charts.
    ```bash
    npm install
    npm install react-router-dom @types/react-router-dom recharts @types/recharts
    ```
    or
    ```bash
    yarn add react-router-dom @types/react-router-dom recharts @types/recharts
    ```

3.  **Start the development server:**
    ```bash
    npm start
    ```
    This will run the app in development mode. Open [http://localhost:3000](http://localhost:3000) (or the port specified in your terminal) to view it in the browser.

### Test Credentials

You can register a new user or use the default user to log in:
-   **Email:** `admin@example.com`
-   **Password:** `password123`

## Project Structure

The project follows a feature-based structure to promote scalability and maintainability.

```
/
├── public/
├── README.md
├── metadata.json
├── index.html
├── index.tsx
├── App.tsx
├── types.ts
├── constants.ts
├── services/
│   └── mockApi.ts      # Simulates backend API calls and data.
├── contexts/
│   └── AppContext.tsx    # Global state management (auth, data).
├── hooks/
│   └── useAppContext.ts # Custom hook to access AppContext.
├── components/
│   ├── charts/         # Reusable chart components.
│   ├── common/         # Generic, reusable UI components (Button, Modal, etc.).
│   └── layout/         # Layout components (Sidebar, Header).
└── pages/
    ├── CustomerListPage.tsx
    ├── CustomerDetailPage.tsx
    ├── DashboardPage.tsx
    ├── LoginPage.tsx
    └── RegisterPage.tsx
```
