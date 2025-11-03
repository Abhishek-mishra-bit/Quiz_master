# Quiz Master

A snarky, self-aware quiz game with multiple categories and difficulty levels.

## Features
- Multiple quiz categories (Science, History, Fun Facts)
- Three difficulty levels (Easy, Medium, Hard)
- Dynamic scoring system
- Witty responses and humor
- MySQL database with Sequelize ORM

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MySQL credentials

4. Create the database:
```sql
CREATE DATABASE quiz_master_db;
```

5. Seed the database with questions:
```bash
npm run seed
```

6. Start the server:
```bash
npm start
```

7. Open your browser and navigate to:
```
http://localhost:3000
```

## Scoring System

| Difficulty | Points (Correct) | Penalty (Wrong) |
|-----------|------------------|-----------------|
| Easy      | +5               | -2              |
| Medium    | +10              | -5              |
| Hard      | +15              | -7              |

## Ranks

- Score ≥ 80: "Quiz Royalty has arrived!"
- 50 – 79: "Quiz Master in training."
- Below 50: "Better luck next time, genius."

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL
- ORM: Sequelize
