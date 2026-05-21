# Reward Points Calculator Application

A React + Vite based web application that calculates customer reward points from transaction data stored in `public/data.json`.

The application provides:

* Reward points calculation based on transaction amount
* Transaction listing using Material UI Data Grid
* Dynamic date range filtering using MUI Date Pickers
* Total reward points summary based on filtered transactions
* Date formatting using the `moment` library

This project is designed as a client-ready implementation focusing on clean UI, reusable components, and efficient reward calculation.

---

# High-level application architecture

<img width="3759" height="1711" alt="architecture-diagram" src="https://github.com/user-attachments/assets/5a370e5e-614b-4d94-bbfa-7a4da11c093c" />

---

# Features

## Reward Points Calculation

Reward points are calculated based on the following business rules:

* No reward points for transactions below $50
* 1 point for every dollar spent between $50 and $100
* 2 points for every dollar spent above $100

### Example

| Purchase Amount | Reward Points |
| --------------- | ------------- |
| $40             | 0             |
| $75             | 25            |
| $120            | 90            |

### Calculation for $120

* $50 → $100 = 50 points
* Above $100 = 20 × 2 = 40 points
* Total = 90 reward points

---

# Tech Stack

* React
* Vite
* Material UI
* MUI Data Grid
* MUI Date Pickers
* moment
* JavaScript

---

# Project Structure

```bash
reward-points/
│
├── public/
│   └── data.json
│
├── src/
│   ├── components/
│   │   ├── Loader.jsx
│   │   ├── UserRewards.jsx
│   │
│   │
│   ├── utils/
│   │   ├── common.js
│   │   └── constants.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

# Installation

Clone the repository:

```bash
git clone https://github.com/sharmainder8719-ai/customer-rewards.git
```

Move into the project folder:

```bash
cd customer-rewards
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm run dev
```

The application will start on:

```bash
http://localhost:5173
```

---

# Required Dependencies

## Material UI

```bash
npm install @mui/material @emotion/react @emotion/styled
```

## Material UI Data Grid

```bash
npm install @mui/x-data-grid
```

## MUI Date Pickers

```bash
npm install @mui/x-date-pickers
```

## Date Formatting Library

```bash
npm install moment
```
## MUI Icons

```bash
npm install @mui/icons-material
```
## Test Library For Unit Test Cases

```bash
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom
```
## Add this in vite.config.js:
```bash
/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.js",
  },
});
```
Run the Test Cases:

```bash
npm run test
```

---

# Data Source

The application reads transaction data from:

```bash
public/data.json
```

Each transaction object follows the structure below:

```json
{
  "customerId": 1,
  "customerName": "John Smith",
  "monthName": "January",
  "year": 2025,
  "transactionId": 100001,
  "purchaseDate": "2025-01-15",
  "productName": "Wireless Mouse",
  "price": 120.50
}
```

---

# Reward Points Utility

Create a utility function to calculate reward points.

## common.js
Example implementation:

```javascript

export const rewardPointsCalculation = (price) => {
     if (price < 0 || Number.isNaN(price)) {
    throw new Error("Invalid price value");
  }
  if (typeof price !== "number") {
    return 0;
  } else {
    const newPrice = Math.floor(price); //removing the decimal values

    if (newPrice > 100) {
      return 2 * (newPrice - 100) + 1 * 50;
    }
};
```

---

# Loading Data from data.json

Example implementation:

```javascript
useEffect(() => {
 try {
      setLoading(true);
      const response = await fetch("/data.json");
      if (!response.ok) {
        throw new Error("Error while fetching the data");
      }
      const recordsList = await response.json();
      let rewardList = recordsList?.map((item) => {
        item = {
          ...item,
          rewardPoints: rewardPointsCalculation(item?.price),
        };
        return item;
      });
      rewardList = sortCustomerData(rewardList, "rewardPoints");
      setCustomerRecords(rewardList);
}, []);
```

---

# Material UI Data Grid

The application uses MUI Data Grid to display:

* Customer ID
* Customer Name
* Transaction ID
* Purchase Date
* Product Name
* Price
* Reward Points

## Example Data Grid Columns

```javascript
const columns = [
  {
    field: 'customerId',
    headerName: 'Customer ID',
    width: 120
  },
  {
    field: 'customerName',
    headerName: 'Customer Name',
    width: 200
  },
  {
    field: 'purchaseDate',
    headerName: 'Purchase Date',
    width: 150
  },
  {
    field: 'productName',
    headerName: 'Product Name',
    width: 200
  },
  {
    field: 'price',
    headerName: 'Price',
    width: 120
  },
  {
    field: 'rewardPoints',
    headerName: 'Reward Points',
    width: 150
  }
];
```

---

# Date Filtering using MUI Date Picker

The application allows users to filter transactions by:

* Start Date
* End Date

The filtered results dynamically update:

* Data Grid rows
* Total reward points summary

## Example Filter Logic

```javascript
const filtered = data.filter((item) => {
  const transactionDate = new Date(item.purchaseDate);

  return (
    (!startDate || transactionDate >= startDate) &&
    (!endDate || transactionDate <= endDate)
  );
});

setFilteredData(filtered);
```

---

# Total Reward Points Summary

The application calculates and displays the total reward points based on the filtered transactions.

## Example

```javascript
const totalRewardPoints = filteredData.reduce(
  (total, item) => total + item.rewardPoints,
  0
);
```

The summary section updates automatically whenever the date filters change.

---
# Different Screen of the Application
<img width="656" height="378" alt="image" src="https://github.com/user-attachments/assets/62cb3cfb-0d4e-4e1a-bf13-e2f373e4eb74" />

<img width="679" height="341" alt="image" src="https://github.com/user-attachments/assets/32c6ab32-96d7-47fe-85d2-75df415e956a" />

<img width="685" height="385" alt="image" src="https://github.com/user-attachments/assets/6bd81681-0aae-4152-8feb-5d2ec420f331" />

<img width="691" height="370" alt="image" src="https://github.com/user-attachments/assets/67be5afe-fac5-4f13-ab8d-6055e58f2adc" />

# Test Cases Results
There are total 98 test cases in 9 different files. The result is given in below image.
<img width="643" height="203" alt="image" src="https://github.com/user-attachments/assets/783f0549-fbd7-41cd-8d1b-6ce5d43a36a0" />


----

# Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| npm run dev     | Start development server |
| npm run build   | Create production build  |
| npm run preview | Preview production build |

---

# License

This project is open source and available under the MIT License.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
