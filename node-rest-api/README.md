# Node.js REST API with Express and Mongoose

This project is a RESTful API built with Node.js, Express, and Mongoose. It provides basic CRUD operations for managing users.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd node-rest-api
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. The API will be running on `http://localhost:3000`.

## API Endpoints

- **GET /users**: Retrieve all users.
- **POST /users**: Add a new user.
- **PUT /users/:id**: Edit a user by ID.
- **DELETE /users/:id**: Delete a user by ID.

You can test the API using Postman or any other API testing tool.

## License

This project is licensed under the MIT License.