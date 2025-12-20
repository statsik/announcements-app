#Announcement App
A simple fullstack application for managing announcements built with React, Node.js, Express, and MongoDB.



Project Setup
To run the application, you need to set up the Backend first, and then the Frontend.

Backend Setup:
Open your terminal and navigate to the server folder: cd server
Install the required dependencies: npm install
Create a file named .env inside the server folder and paste the following configuration (fill in your MongoDB Atlas details):
PORT=3000
MONGODB_USER=your_username
MONGODB_PASSWORD=your_password
MONGODB_URL=cluster0.xxxxx.mongodb.net
MONGODB_DB=harmoniq
Start the backend server: npm run dev

Frontend Setup:
Open a new terminal window and navigate to the root folder of the project.
Install dependencies: npm install
Start the frontend application: npm run dev
Open your browser and visit the URL shown in the terminal.



API Endpoints
The Backend API runs at http://localhost:3000.
GET /announcements
Retrieves a list of all announcements. Supports query parameters for filtering:
search: Filter by text in title or body
category: Filter by specific category

GET /announcements/:id
Retrieves details of a specific announcement by its ID.

POST /announcements
Creates a new announcement.
Required JSON Body: title, body, category, publicationDate

PUT /announcements/:id
Updates an existing announcement.
Required JSON Body: title, body, category, publicationDate, lastUpdate



Návod, ako API otestovať (Testing Guide)
You can test the API using Postman.
To create an announcement:
Open Postman and create a new request.
Set the HTTP method to POST.
Set the URL to: http://localhost:3000/announcements
Go to the Body tab, select raw, and choose JSON.
Paste the following JSON data:
{
"title": "Summer Festival",
"body": "Join us for the annual music festival.",
"category": "Community events",
"publicationDate": "20/12/2025"
}
Click Send. You should receive a 201 Created status. Refresh the frontend page to see the new item.