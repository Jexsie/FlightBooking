# Flight Booking Web Application

A modern web application for booking flight tickets from France to Spain, built with HTML, CSS, and JavaScript. All data is stored locally using localStorage and sessionStorage.

## Features

- **User Authentication**

  - User registration (sign up)
  - User login
  - Session management

- **Ticket Booking**

  - Book one or multiple tickets at once
  - Select flight class (Economy, Business, First Class)
  - Choose departure date
  - Real-time price calculation

- **Dashboard**

  - View total number of tickets in the system
  - See registered users count
  - View ticket owners and their ticket counts
  - See total spending per user
  - Recent bookings overview

- **My Tickets**
  - View all your booked tickets
  - See detailed ticket information
  - View booking summary and total spent

## Getting Started

1. Open `index.html` in a web browser
2. Create an account or login with existing credentials
3. Start booking flights!

## File Structure

```
don/
├── index.html          # Login page
├── signup.html         # Registration page
├── dashboard.html      # Dashboard with statistics
├── book-ticket.html    # Ticket booking page
├── my-tickets.html     # User's ticket list
├── style.css           # Styling
├── app.js              # Main application logic
├── auth.js             # Authentication module
├── tickets.js          # Ticket management module
└── storage.js          # localStorage/sessionStorage utilities
```

## Data Storage

- **localStorage**: Stores users and tickets persistently
- **sessionStorage**: Stores current user session

## Flight Classes & Pricing

- **Economy**: €150 per ticket
- **Business**: €350 per ticket
- **First Class**: €600 per ticket

## Route

All flights are from **France** to **Spain**.

## Browser Compatibility

Works in all modern browsers that support:

- localStorage
- sessionStorage
- ES6 JavaScript features
