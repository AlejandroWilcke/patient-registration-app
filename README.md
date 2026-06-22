# Patient Registration App
It allows users to register patients by submitting personal information and a document photo. After a successful registration, the backend stores the patient, saves the uploaded document photo, and dispatches an email notification through Laravel's queue system.

## Requirements
You only need Docker.
No local PHP, Composer, Node, or PostgreSQL. Full installation is through docker-compose.

## Setup
- Extract the .zip file
- cd patient-registration && docker compose up -d --build
- If you want to see the generated emails for Mailtrap, set in the .env with your credentials:

MAIL_USERNAME=
MAIL_PASSWORD=

Once the containers are running, open the application at: 

http://localhost:8000

## Tech Stack

### Backend
- Laravel
- PHP
- PostgreSQL

### Frontend
- React
- TypeScript
- Vite

Behind the scenes, what docker is doing:

- Copies .env.example to .env
- Installs backend dependencies
- Installs frontend dependencies
- Generates the Laravel application key
- Runs the database migrations
- Creates the Laravel storage symbolic link for uploaded document photos
- Starts the Laravel backend API 
- Starts the React frontend
- Starts the PostgreSQL database
- Starts the queue worker used to process the email notification job