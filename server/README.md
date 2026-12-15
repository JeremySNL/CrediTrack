# CrediTrack

CrediTrack is a REST API for managing informal loans, designed to make the work of street lenders easier.

The API lets you manage users, clients, loans, installments and payments, keeping an organized record of every operation.

## Technologies

* Node.js
* Express
* Prisma ORM
* PostgreSQL
* JWT
* Jest
* Supertest

## Models

### User

Represents the system user, that is, the person who manages the loans.

A user can have multiple loans.

### Client

Represents the person who receives a loan.

A client can have multiple loans.

### Loan

Represents the money lent to a client.

A loan belongs to a user and a client, and can have multiple installments.

### Installment

Represents a part of the loan that must be paid on a given date.

An installment belongs to a loan and can have multiple payments.

### Payment

Represents a payment made by the client. It allows recording full or partial payments of an installment.

## Relationships

```text
User 1 ─────────── N Loans
Client 1 ───────── N Loans
Loan 1 ─────────── N Installments
Installment 1 ──── N Payments
```

## Endpoints

### Users / Authentication

| Method | Endpoint         | Description            | Access |
| ------ | ---------------- | ---------------------- | ------ |
| POST   | `/auth/register` | Register a user        | Public |
| POST   | `/auth/login`    | Log in                 | Public |
| GET    | `/auth/me`       | Get the authenticated user | User |

### Clients

| Method | Endpoint       | Description        | Access |
| ------ | -------------- | ------------------ | ------ |
| GET    | `/clients`     | Get all clients    | User   |
| GET    | `/clients/:id` | Get a client       | User   |
| POST   | `/clients`     | Create a client    | User   |
| PUT    | `/clients/:id` | Update a client    | User   |
| DELETE | `/clients/:id` | Delete a client    | User   |

### Loans

| Method | Endpoint     | Description     | Access |
| ------ | ------------ | --------------- | ------ |
| GET    | `/loans`     | Get all loans   | User   |
| GET    | `/loans/:id` | Get a loan      | User   |
| POST   | `/loans`     | Create a loan   | User   |
| PUT    | `/loans/:id` | Update a loan   | User   |
| DELETE | `/loans/:id` | Delete a loan   | User   |

### Installments

| Method | Endpoint                  | Description                       | Access |
| ------ | ------------------------- | --------------------------------- | ------ |
| GET    | `/loans/:id/installments` | Get the installments of a loan    | User   |
| GET    | `/installments/:id`       | Get an installment                | User   |
| PUT    | `/installments/:id`       | Update an installment             | User   |

### Payments

| Method | Endpoint                     | Description                         | Access |
| ------ | ---------------------------- | ----------------------------------- | ------ |
| GET    | `/installments/:id/payments` | Get the payments of an installment  | User   |
| GET    | `/payments/:id`              | Get a payment                       | User   |
| POST   | `/installments/:id/payments` | Register a payment                  | User   |
| PUT    | `/payments/:id`              | Update a payment                    | User   |
| DELETE | `/payments/:id`              | Delete a payment                    | User   |

## Authentication

The API uses JWT to authenticate users.

Protected endpoints require the token in the header:

```text
Authorization: Bearer <token>
```

## Example flow

A typical flow in CrediTrack looks like this:

```text
1. The user registers
        ↓
2. Logs in
        ↓
3. Creates a client
        ↓
4. Creates a loan for the client
        ↓
5. The loan generates its installments
        ↓
6. The client makes a payment
        ↓
7. The payment is recorded on the installment
        ↓
8. The installment updates its status
        ↓
9. When all installments are paid,
   the loan becomes completed
```

## Statuses

### Loan

```text
ACTIVE
COMPLETED
OVERDUE
CANCELLED
```

### Installment

```text
PENDING
PAID
OVERDUE
```

## Installation

Clone the repository:

```bash
git clone <REPOSITORY_URL>
cd CrediTrack
```

Install the dependencies:

```bash
npm install
```

Set the environment variables in `.env`:

```env
DATABASE_URL="postgresql://user:password@host:port/database"
JWT_SECRET="your_secret"
PORT=3000
```

Run the migrations:

```bash
npx prisma migrate dev
```

Start the server:

```bash
npm run dev
```

## Author

Project developed as a practice for Applied Programming 2.
