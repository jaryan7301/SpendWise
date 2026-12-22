# SpendWise – Smart Expense Tracker

SpendWise is a full-stack expense tracking application built using the MERN stack. It helps users record, manage, search and analyze their personal expenses through a simple dashboard.

## Features

- Dashboard displaying total expenses, transaction count and average expense.
- Add new expenses.
- Edit existing expenses.
- Delete expenses.
- Categorize expenses into Food, Travel, Shopping, Education and Other.
- Search expenses by title.
- Filter expenses by category.
- Visual expense analytics using charts.
- Store expense records in MongoDB Atlas.
- Responsive user interface.

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- React Router DOM
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST API
- dotenv
- CORS

## Project Architecture

```text
SpendWise/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── expenseController.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SpendWise
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

### 4. Start the backend

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | Retrieve all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Expense Categories

- Food
- Travel
- Shopping
- Education
- Other

## Testing

The following functionality was manually verified during development:

- Backend connection to MongoDB Atlas.
- Retrieving expense records.
- Creating expense records.
- Updating expense records.
- Deleting expense records.
- Displaying database records in the React dashboard.
- Dashboard statistics and category analytics.

## Screenshots

Add your actual application screenshots in a `screenshots` folder and link them here.

Example:

```markdown
![SpendWise Dashboard](screenshots/dashboard.png)
![Recent Transactions](screenshots/transactions.png)
![Add Expense](screenshots/add-expense.png)
```

## Code0 Usage

Document only the Code0 assistance actually used during development.

For each task, include:
- Task performed using Code0.
- Assistance or suggestion received.
- How the result was independently checked.
- Final outcome.

Do not claim Code0 usage for tasks that were not performed using the extension.

## Future Improvements

- User authentication and authorization.
- Monthly budget planning.
- Monthly and yearly expense reports.
- Downloadable expense reports.
- Improved analytics and visualizations.

## Author

Aryan Jaiswal

B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning)

## Application Screenshots

### 1. Dashboard
![SpendWise Dashboard](screenshots/dashboard.png)

### 2. Recent Transactions
![Recent Transactions](screenshots/transactions.png)

### 3. Add Expense
![Add Expense](screenshots/add-expense.png)

## Verified Manual Test Results

The following application tests were performed manually:

| Test Case | Expected Result | Status |
|---|---|---|
| Add Expense | New expense is saved successfully | PASS |
| View Expenses | Saved expenses appear on dashboard | PASS |
| Edit Expense | Existing expense updates successfully | PASS |
| Delete Expense | Selected expense is deleted | PASS |
| Page Refresh | Data persists after refreshing the page | PASS |
| MongoDB Integration | Expense records are stored in MongoDB | PASS |

All listed tests were completed successfully.
