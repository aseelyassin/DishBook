# DishBook

I wanted a cookbook where I could search for a dish using an ingredient I already have at home. I can also save another cook’s recipe and change my copy without affecting theirs.

The [Expo app](https://github.com/aseelyassin/DishBook) and [Express backend](https://github.com/aseelyassin/DishBook/tree/main/backend) are in the same repo. The app code is in `src` and the API is in `backend`.

## What I can do

- Register, log in and log out.
- Browse six starter recipes, follow cooks and see the most saved recipes of the last seven days.
- Add, edit and delete my recipes. I can search by name or ingredient and filter by category.
- Choose a photo from my phone, use a cover or leave the photo blank.
- Share a recipe while keeping my personal notes private.

I used ChatGPT to generate the six dish photos that come with the app.

## Running the project

I used Node.js 22.19, PostgreSQL 17 and Expo SDK 58. Open two terminals in the project folder.

### Backend

Create an empty database called `dishbook` in pgAdmin. In the first terminal, run these commands.

```sh
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env`. Put your PostgreSQL connection URL in `DATABASE_URL` and leave `PORT` at 3000. For `JWT_SECRET`, run this command and copy the result into the same file.

```sh
node -p "require('crypto').randomBytes(32).toString('hex')"
```

Create the tables, generate Prisma Client and start the API.

```sh
npx prisma db push
npx prisma generate
npm start
```

Open [localhost on port 3000](http://localhost:3000) to check that the API is running. Leave this terminal open.

### Expo app

In the second terminal, stay in the main project folder. The app normally uses the Expo host on port 3000. To set the address manually, copy the main folder’s `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL`.

| Where the app runs | API address |
| --- | --- |
| Web on the same computer or iOS Simulator | `http://localhost:3000` |
| Android Studio emulator | `http://10.0.2.2:3000` |
| Physical phone | `http://192.168.1.20:3000` (example) |

For a phone, connect both devices to the same Wi-Fi. On Windows, run `ipconfig` and replace the example IP with the computer’s Wi-Fi IPv4 address. Check that the API opens in the phone browser. Keep the database URL and JWT secret in the backend only.

```sh
npm install
npx expo start
```

Press `w` for web or scan the QR code with Expo Go for SDK 58. If you change the API address, restart Expo with `npx expo start --clear`.

## How to test it

1. Choose **Create account**. Enter a name, a test email and a password with at least eight characters. Log in with the same details.
2. Follow a cook and save a recipe from the feed. Open **Cookbook**, edit your copy and search for one of its ingredients.
3. Add a recipe. Try saving without ingredients first. Fill them in, add a personal note and turn on **Share with the feed**.
4. Log out from **Profile** and create a second account. Check that it can save the shared dish but can’t see the note or change the original.
5. Restart the API, reopen the app and sign in to the first account. Check that your changes are still there. Cancel a deletion, then confirm it. If you delete everything, the cookbook should stay empty when you log back in.

Run `npm test` from the main folder for the form and search tests.

## Testing and limits

I tested the Expo web build in Chrome on Windows with the local API. The iOS and Android bundles also built successfully. I haven’t tested the full flow in Expo Go or a native development build.

The app needs the API running. Closing or refreshing the app signs me out. The token lasts one hour. Refresh the feed for new posts. If I stop sharing a recipe, anyone who already saved it keeps their copy.

## Project files

- [Screen flow](docs/screen-flow.svg)
- [Database diagram](docs/database.svg)
- [API endpoints and example requests](backend/README.md)
- [Screenshots](docs/SCREENSHOTS.md)
