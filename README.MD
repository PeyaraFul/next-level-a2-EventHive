# EventHive – Event Management & Ticket Booking API

A RESTful Backend API for managing events and ticket bookings. EventHive provides secure authentication, role-based authorization, event management, and booking functionality using Node.js, Express.js, TypeScript, and PostgreSQL.

## Live Deployment

- **Live API:** https://a2-event-hive-six.vercel.app
- **GitHub Repository:** [Add your GitHub repository URL]
- **Interview Video:** [Add your interview video URL]

## Project Overview

EventHive is an event management platform where users can register, authenticate, and interact with events based on their assigned roles.

The system has two types of users:

- **Organizer:** Can create, manage, update, and delete their own events.
- **Attendee:** Can browse events, book tickets, and manage their bookings.

The backend follows a structured architecture to separate routes, controllers, services, middleware, and database operations.

## Features

### Authentication & Authorization
- User authentication using JSON Web Tokens (JWT).
- Secure password hashing using bcrypt.
- Role-Based Access Control (RBAC).
- Protected API endpoints.
- Token verification and expiration handling.
- Authorization based on user roles.

### Event Management
- Create new events.
- Retrieve event information.
- Update existing events.
- Delete events based on ownership and booking restrictions.
- Manage total seats and available seats.

### Booking Management
- Book tickets for available events.
- Calculate booking prices automatically.
- Check event availability before booking.
- Prevent organizers from booking their own events.
- Prevent bookings for past events.
- Manage booking statuses.
- Maintain available seat counts.

### Business Logic
- Prevent event deletion when confirmed bookings exist.
- Recalculate available seats when total seats change.
- Prevent reducing total seats below confirmed tickets.
- Validate event ownership before modification.
- Handle invalid requests and application errors centrally.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| TypeScript | Type Safety |
| PostgreSQL | Database |
| JWT | Authentication |
| bcrypt | Password Hashing |
| tsup | TypeScript Bundler |
| Git & GitHub | Version Control |
| Vercel | Deployment |

## Project Structure

```text
EventHive/
│
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── events/
│   │   └── bookings/
│   │
│   ├── routes/
│   ├── types/
│   ├── db/
│   ├── app.ts
│   └── server.ts
│
├── dist/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

*Note: Adjust the folder structure above to match your actual repository.*

## Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd EventHive
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Use the following configuration:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/eventhive
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

### 5. Configure PostgreSQL

- Install and configure PostgreSQL.
- Create an EventHive database.
- Configure the `DATABASE_URL` in your `.env` file.
- Execute the project's database schema or migration scripts to create the required tables.

### 6. Run the Development Server

```bash
npm run dev
```

### 7. Build the Project

```bash
npm run build
```

### 8. Start the Production Server

```bash
npm start
```

## Environment Variables

Create a `.env.example` file:

```env
PORT=5000
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=7d
```

| Variable | Description |
|---|---|
| PORT | Server port |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret key for JWT signing and verification |
| JWT_EXPIRES_IN | JWT expiration duration |

**Security:** Never commit your actual `.env` file or expose your JWT secret and database credentials.

## API Documentation

**Base URL:**

```text
https://a2-event-hive-six.vercel.app
```

All API endpoints should be documented with their exact HTTP methods, paths, access permissions, request bodies, and response formats as specified in the assignment.

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `[Exact registration path]` | Register a new user | Public |
| POST | `[Exact login path]` | Authenticate a user | Public |

### Event Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `[Exact event list path]` | Retrieve events | As specified |
| GET | `[Exact event details path]` | Retrieve event details | As specified |
| POST | `[Exact event creation path]` | Create an event | Organizer |
| PATCH | `[Exact event update path]` | Update an event | Event owner |
| DELETE | `[Exact event deletion path]` | Delete an event | Event owner |

### Booking Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `[Exact booking creation path]` | Create a booking | Attendee |
| GET | `[Exact booking list path]` | Retrieve bookings | As specified |
| GET | `[Exact booking details path]` | Retrieve booking details | As specified |
| PATCH | `[Exact booking update/cancel path]` | Update or cancel a booking | As specified |

**Important:** The endpoint names above are documentation placeholders, not verified assignment routes. Replace them with the exact paths and access rules from your assignment before submission.

### Authentication Header

Protected endpoints require an Authorization header in the format specified by the assignment:

```http
Authorization: Bearer <JWT_TOKEN>
```

The authentication middleware verifies the token, checks the user, and applies role-based authorization.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

### Error Response Example

```json
{
  "success": false,
  "message": "Event not found"
}
```

*The final response structure must match the assignment specification exactly.*

## Database Overview

The application uses PostgreSQL to manage relational data.

### Users

Stores user information, credentials, and roles.

### Events

Stores event information, including:

- Event title and description.
- Category and location.
- Event date.
- Ticket price.
- Total seats.
- Available seats.
- Organizer reference.

### Bookings

Stores ticket booking information, including:

- Event reference.
- Attendee reference.
- Number of tickets.
- Total booking price.
- Booking status.
- Booking creation timestamp.

## Business Rules

1. Only authorized organizers can create events.
2. Organizers can update and delete only their own events.
3. Organizers cannot book their own events.
4. Users cannot book events that have already passed.
5. Booking is rejected when available seats are insufficient.
6. Booking price is calculated using event price multiplied by tickets booked.
7. Available seats are updated after successful booking.
8. Events with confirmed bookings cannot be deleted.
9. When total seats are updated, available seats must be recalculated based on confirmed tickets.
10. Total seats cannot be reduced below the number of confirmed tickets.

## Error Handling

The application uses centralized error handling to provide consistent API error responses.

Common errors include:

- Invalid or missing authentication tokens.
- Unauthorized role access.
- Missing resources.
- Invalid request data.
- Insufficient available seats.
- Database and server errors.

## Development Scripts

```bash
npm run dev
```

Runs the development server.

```bash
npm run build
```

Builds the TypeScript application using tsup.

```bash
npm start
```

Runs the compiled production application.

## Deployment

The application is deployed on Vercel.

**Live URL:** https://a2-event-hive-six.vercel.app

Required production environment variables:

```env
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=7d
```

Make sure the PostgreSQL database is accessible from the deployment environment and all required database tables are created.

## Interview Video

**Project Explanation & Technical Interview:**

[Add your interview video URL here]

## Author

**Developer:** Add your name

**GitHub:** Add your GitHub profile URL

**Project:** EventHive – Event Management & Ticket Booking API

---

*EventHive is developed as a backend development project to demonstrate REST API development, authentication, authorization, relational database management, and real-world business logic using Node.js, Express.js, TypeScript, and PostgreSQL.*
