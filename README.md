# Shipping Box App

## Overview

Shipping Box App is a single-page React application that calculates shipping costs for boxes.

---

## Features

- Add a shipping box using a form
- Required field validation with clear error messages
- Prevents negative weight values and defaults them to zero
- Converts box color from HEX to RGB format
- Calculates shipping cost based on destination country & weight
- Displays saved boxes in a table
- Responsive layout across devices

---

## Tech Stack

- React (Vite)
- React Router
- Context API + useReducer
- Plain CSS

---

## Application Structure

The project follows an MVC-style structure where presentation and business logic are separated.

src/
├── assets/
├── components/
├── pages/
├── context/
├── services/
├── utils/
├── config/

---

## Routes

Route
`/add-box` - Add a new shipping box (default)
`/box-list` - View all saved boxes

---

## Shipping Cost Calculation

Shipping cost is calculated using the following formula:
Shipping Cost = Weight (kg) × Country Rate

Country rates are loaded from config:

- Sweden → 7.35 INR
- China → 11.53 INR
- Brazil → 15.63 INR
- Australia → 50.09 INR

---

## Steps to Build the Project

### 1. Project Setup

- Initialized a React project using Vite for fast development.
- Installed required dependencies such as React Router.
- Configured environment variables for country-wise shipping rates.

---

### 2. Folder Structure and Architecture

- Created a clean folder structure to separate UI, logic, and state.
- Followed an MVC-style approach to keep components reusable and maintainable.

---

### 3. Routing and Navigation

- Implemented client-side routing using React Router.
- Created a top navigation bar to switch between form and table views.
- Ensured smooth navigation without page reloads.

---

### 4. Add Box Form Implementation

- Built a controlled form component to capture box details.
- Added validation for required fields.
- Prevented negative weight input and defaulted it to zero.

---

### 5. State Management

- Implemented global state using React Context and useReducer.
- Centralized box data so it can be accessed across views.

---

### 6. Service Layer Integration

- Added a mock service layer to simulate API endpoints.
- Used the service layer within context to manage data flow.
- Handled service failures.
- The application simulates backend behavior using a service layer:
- - `saveBox()` – Saves a box
- - `getBoxes()` – Retrieves the list of boxes
- These functions behave like API endpoints and include basic error simulation to demonstrate error handling.

---

### 7. Business Logic Handling

- Extracted business logic into utility functions:
  - HEX to RGB color conversion
- Loaded configuration values from config.

---

### 8. Box List Table

- Displayed saved boxes in a responsive table.
- Formatted shipping cost values in INR.
- Handled empty and error states properly.

---

## How to Run the Project

### Install dependencies

```
npm install
```

### Start the development server

```
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## Possible Enhancements

- Persist data using localStorage
- Add edit and delete functionality
- Introduce loading indicators
- Add unit tests

---

## Conclusion

This project demonstrates a structured approach to building a small React application with clear separation of concerns, proper validation, error handling, and responsive design.
