
# Hospital Appointment API

A Hospital Appointment Management CRUD project built using Node.js, TypeScript, Prisma 7 and PostgreSQL.

## Features

- Patient management: Create, read, search, update and delete patients.
- Doctor management: Create, read, search by specialty and delete doctors.
- Appointment management: Book, retrieve, update status, cancel and delete appointments.
- Relational queries using Prisma connect and include.
- Database seeding and CRUD testing.

## Tech Stack

- Node.js
- TypeScript
- Prisma ORM 7
- PostgreSQL

## Setup

Install dependencies:

```bash
npm install
```

Generate Prisma Client:

```bash
npx prisma generate
```

Seed the database:

```bash
npx prisma db seed
```

Run tests:

```bash
npx tsx src/test.ts
```
