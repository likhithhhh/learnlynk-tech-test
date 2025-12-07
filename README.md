# LearnLynk Technical Test — Node.js + Express

# Overview

This project is my solution for the LearnLynk technical assignment.
It contains:

A PostgreSQL database schema
A small Express API
A mock (fake) database for testing
Clean and simple code structure

# 1. Database Schema

You can find the database design in:

`/schema/schema.sql`

I created three tables:

students – store basic student details
applications – store student application information
interactions – store communication details like calls, emails, meetings
Each table has the required foreign keys and indexes.



# 2. API Endpoint

The main API logic is in:

`/api/createInteraction.js`

# POST /interactions

This endpoint creates a new interaction for a student’s application.

# Example Input
### Request Body:

```json
{
  "student_id": 1,
  "application_id": 10,
  "interaction_type": "call",
  "notes": "Follow-up call"
}

What the API does:

Checks if the student exists
Checks if the application belongs to that student
Makes sure the interaction type is either: call, email, or meeting
Automatically adds the current date and time
Returns a success message with the new interaction
