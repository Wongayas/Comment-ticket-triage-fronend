# Comment-Ticket-Triage (Frontend)

A React frontend for the Comment-Ticket-Triage application, built with React and Vite.

## Live Application

[Insert your Vercel deployment URL]

## Application Navigation

The application provides three navigation buttons in the header:

- **Comment** – Displays comments retrieved from `GET /comments`.
- **Ticket** – Displays tickets retrieved from `GET /tickets`.
- **Submit** – Allows users to submit a comment for AI classification via `POST /comments`.

Additionally, clicking an individual ticket opens its details using `GET /tickets/{id}`.

All four API endpoints can therefore be accessed through the application's UI.

## Technologies

- React
- Vite
- JavaScript
- Axios
- CSS

## Setup Instructions

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone [your-frontend-repository-url]
   ```

2. Navigate to the project directory:

   ```bash
   cd Comment-ticket-triage-fronend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

The application will be available at the local URL displayed in your terminal.
