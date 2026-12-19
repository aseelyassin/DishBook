# DishBook

[GitHub repository](https://github.com/aseelyassin/DishBook)

I made DishBook to keep recipes I want to cook again in one place.

## Project 2 progress

The Express API is in [backend](backend). Each user has a private cookbook in PostgreSQL. The Expo app still runs the Project 1 version with local recipes and a demo login. Connecting the two is the next step.

### Run the API

Use Node.js 22.19 or newer and PostgreSQL. Create an empty database called `dishbook` in pgAdmin or with `createdb dishbook`. From the project folder, run

```sh
cd backend
npm install
```

Copy `.env.example` to `.env` inside `backend`. Set `DATABASE_URL` to your PostgreSQL connection URL. For `JWT_SECRET`, generate a random value with the command below and paste the result into the file. Keep this file private.

```sh
node -p "require('crypto').randomBytes(32).toString('hex')"
```

Run these commands in the same terminal to create the tables, generate Prisma Client and start Express.

```sh
npx prisma db push
npx prisma generate
npm start
```

Open [localhost on port 3000](http://localhost:3000/) to check that the API is running.

### Test the API

Use `POST /users` to register and `POST /auth` to log in. The [API guide](backend/README.md) has examples to try in Postman. The demo login below only works in the Expo app.

## Run the Project 1 Expo app

Open a second terminal in the project folder and run

```sh
npm install
npx expo start
```

Then press `w` to open the app in a web browser.

## Demo login

- Email: `chef@dishbook.com`
- Password: `Dish1234!`

## Features

- Browse six sample recipes and open their ingredients and cooking steps.
- Search by name or ingredient and filter by category.
- Add and edit recipes, or confirm before deleting one.
- Keep changes on the same device after closing the app.
- View recipe counts in Profile and log out.

## Known limitations

The app still saves recipes on the device. Signing up through the API won’t create a login in the Expo app yet.

## Screen flow and screenshots

- [Screen-flow diagram](docs/SCREEN-FLOW.md)
- [Screenshots of the six main screens](docs/SCREENSHOTS.md)

## Testing

- Project 1 was tested in a web browser on Windows using Expo’s web build.
- The API was tested separately on Windows with Node.js 22.19 and PostgreSQL 17. The tests covered login, invalid requests, private recipes and saving changes across server restarts.
- Testing the full flow from Expo Go is still pending.

## Project 1 submitted version

I made the ZIP from the exact commit tagged [`final-submission`](https://github.com/aseelyassin/DishBook/tree/final-submission).

## AI disclosure

I used AI to learn and understand the code and to help with the app’s design, including the logo. I used ChatGPT to generate the dish images.

For Project 2, I used AI to adapt the MyTasksAPI examples to DishBook, implement the backend, test the routes and write the setup instructions.
