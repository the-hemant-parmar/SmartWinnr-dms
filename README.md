# Document Management System (DMS)

A simple Document Management System built using the **MEAN stack** (MongoDB, Express.js, Angular, Node.js).  
This project supports authentication, document upload, tagging, search, and basic access control.

---

## Features

-   User Registration and Login
-   JWT-based Authentication
-   Protected Routes (Documents accessible only after login)
-   Upload Documents (PDF, images, etc.)
-   Add title and tags to documents
-   View uploaded documents
-   Responsive UI
-   Simple version-ready backend structure

---

## Tech Stack

### Backend

-   Node.js
-   Express.js
-   MongoDB (Mongoose)
-   JWT Authentication
-   Multer (file upload)

### Frontend

-   Angular (Standalone Components)
-   Angular Router
-   HttpClient
-   FormsModule
-   Basic CSS styling

---

## Prerequisites

-   Node.js (v18 or later recommended)
-   MongoDB (local or Atlas)
-   Angular CLI

Install Angular CLI:

```

npm install -g @angular/cli

```

---

## Backend Setup

1. Navigate to backend directory

```

cd backend

```

2. Install dependencies

```

npm install

```

3. Ensure MongoDB is running

```

mongodb://127.0.0.1:27017

```

4. Start backend server

```

node app.js

```

Backend runs on:

```

[http://localhost:4000](http://localhost:4000)

```

---

## Frontend Setup

1. Navigate to frontend directory

```

cd frontend

```

2. Install dependencies

```

npm install

```

3. Start Angular application

```

ng serve

```

Frontend runs on:

```

[http://localhost:4200](http://localhost:4200)

```

---

## Application Flow

1. User opens the application
2. Redirected to Login page
3. User can Register or Login
4. After login, redirected to Documents page
5. User can upload and view documents
6. All document routes are protected using Auth Guard

---

## Authentication

-   JWT token is generated on login
-   Token is stored in localStorage
-   Auth Guard validates token on frontend routes
-   Backend middleware validates token on protected APIs

---

## Notes

-   Project intentionally kept simple
-   No external UI libraries used
-   Easy to extend with:
    -   Document versioning
    -   Role-based permissions
    -   Sharing features
    -   Cloud storage integration

---

## Real-world Reference

-   Google Drive
-   Microsoft SharePoint

---

## Author

Created as a technical assignment demonstrating a simple yet complete Document Management System using the MEAN stack.

```

```
