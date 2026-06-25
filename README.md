# Product Catalog Backend

A simple product catalog application built using **Node.js, Express, MongoDB, and EJS**.

## Features

* Display products with pagination (20 products per page)
* Category filtering
* Update product details
* Cursor-based pagination using `updatedAt` and `_id`
* MongoDB indexing for faster queries
* Seed script to generate 200,000 sample products

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* EJS

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root.

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=3000
```

## Seed Database

```bash
node seed.js
```

## Run the Project

```bash
node app.js
```

Open:

```
http://localhost:3000
```

## Project Structure

```
InternTask/
│── public/
│── views/
│── app.js
│── db.js
│── seed.js
│── package.json
│── .env
```

## Performance Optimizations

* Cursor-based pagination
* MongoDB indexes on:

  * `updatedAt`
  * `_id`
  * `category`

## Author

Vighnesh Takke
