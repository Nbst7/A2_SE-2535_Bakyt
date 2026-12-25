# Assignment 2 — Books API with Express

**Name:** Nurzhan Bakyt
**Group:** SE-2535
**Student ID last digit / variant:** 1 (Books)

## Run

    npm install
    npm start
    npm run dev

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | / | API info |
| GET | /api/books | List books, optional `?author=` |
| GET | /api/books/:id | Get one book |
| POST | /api/books | Create a book |
| PUT | /api/books/:id | Replace a book |
| PATCH | /api/books/:id | Update the fields sent |
| DELETE | /api/books/:id | Delete a book |

## Architecture

A request first gets an ID, then passes the logger and `express.json()`. The router matches the method and path and runs validation for POST, PUT and PATCH. The controller reads `req`, calls the model and sends the JSON response. The model validates and stores books in `data/books.json`. Unknown paths reach the not-found middleware, and errors go to the error handler.

## What Express replaced

1. Parsing the URL and matching method and path by hand.
2. Extracting the `:id` parameter from the path.
3. Reading the request body stream and calling `JSON.parse`.
4. Parsing the query string with `new URL(...)`.
5. Setting `Content-Type` and calling `JSON.stringify` for every response.

## AI Usage Statement

I worked on this project by following the assignment requirements and trying to understand each step. I used Claude (Anthropic) when I needed help understanding certain concepts, fixing errors, or figuring out what to do next. I also used it to get explanations and suggestions that helped me continue working on the project.