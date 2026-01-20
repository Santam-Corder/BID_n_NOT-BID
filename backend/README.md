# Bid/No-Bid System Backend Setup

This document outlines the steps to run the newly created backend for the Bid/No-Bid System.

## Prerequisites
- Node.js installed on your system.

## Setup Instructions

1.  **Navigate to the backend directory:**
    Open a terminal and run:
    ```bash
    cd "d:\vs code repo\BID_n_NOT-BID-1\backend"
    ```

2.  **Install Dependencies:**
    (I have already run this for you, but if needed):
    ```bash
    npm install
    ```

3.  **Start the Server:**
    ```bash
    npm start
    ```
    The server will run on `http://localhost:3000`.

4.  **Open the Application:**
    Open `d:\vs code repo\BID_n_NOT-BID-1\Bid No Bid.html` in your web browser.

## Features Implemented
- **Data Persistence:** Projects are now saved to `backend/data/projects.json` instead of being lost on refresh.
- **REST API:**
    - `GET /api/projects`: Load projects
    - `POST /api/projects`: Create project
    - `PUT /api/projects/:id`: Update project
    - `DELETE /api/projects/:id`: Delete project

## Notes
- To reset the data, you can delete the `backend/data/projects.json` file and restart the server (it will recreate it with sample data).
