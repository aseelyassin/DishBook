# DishBook

I made DishBook so I could keep the recipes I actually use in one place. I can look up a dish by an ingredient I have at home, check the steps and change the recipe the next time I make it.

The [Expo app](https://github.com/aseelyassin/DishBook) and the [Express API](https://github.com/aseelyassin/DishBook/tree/main/backend) are in the same repository. The app is in `src` and the API is in `backend`.

## What works

- Create an account, log in and log out.
- Browse six starter recipes in the feed, follow cooks and see which recipes people saved most in the last seven days.
- Pick a photo from the device, choose a cover or leave the recipe without a photo.
- Save a private copy of a shared recipe and change it in my own cookbook.
- Search by name or ingredient, filter by category and see recipe counts on the profile.
- Open a recipe, edit it or delete it after confirming.

I kept the feed separate from my cookbook. The server adds six recipes from DishBook Kitchen once. New users see them straight away, but their personal cookbook only contains recipes they add or save. Deleting the last one leaves it empty.

## How to run it

I used Node.js 22.19, PostgreSQL 17 and Expo SDK 58. Open two terminals in the project folder.

### 1. Start the backend

Create an empty PostgreSQL database named `dishbook` in pgAdmin. In the first terminal run

```sh
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env`. Set `DATABASE_URL` to your PostgreSQL connection URL. Replace the username, password, host and port with your own values. Keep the API port at 3000 for the examples below.

Generate a value for `JWT_SECRET` with this command and paste the result into `backend/.env`.

```sh
node -p "require('crypto').randomBytes(32).toString('hex')"
```

In the same terminal, create the tables, generate Prisma Client and start Express.

```sh
npx prisma db push
npx prisma generate
npm start
```

Open [http://localhost:3000](http://localhost:3000). You should see “DishBook API is running!” Leave this terminal open.

### 2. Start Expo

In the second terminal, stay in the main project folder. By default the app tries the Expo host on port 3000. To set the address yourself, copy the top-level `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL`.

| Where I run the app | Example API address |
| --- | --- |
| Web on the same computer or iOS Simulator | `http://localhost:3000` |
| Android Studio emulator | `http://10.0.2.2:3000` |
| Phone with Expo Go | `http://192.168.1.20:3000` |

For a phone, use the computer’s actual Wi-Fi IPv4 address in place of the example. On Windows I can find it with `ipconfig`. Both devices need to be on the same Wi-Fi. Check that the API opens in the phone browser and that Windows allows Node.js on the private network. Keep database details and the JWT secret in the backend only.

```sh
npm install
npx expo start
```

Press `w` for web or scan the QR code using Expo Go for SDK 58. After changing the address, restart Expo with `npx expo start --clear`.

## How to test it

1. Tap **Create account**. Enter a name, a test email and a password with at least 8 characters. Log in with the same details. There is no shared demo account.
2. Open a dish in **Feed**, follow the cook and tap **Save to cookbook**. Check **Following** and **Top this week**.
3. Tap **Add**. Try saving without ingredients first. Add a photo, fill in the missing fields and turn on **Share with the feed**. The personal notes stay private.
4. Open **Cookbook**. Edit the time and search for an ingredient. Try a category that has no matches, then clear the filters.
5. Log out from Profile. Create a second account. Check that it can save the shared recipe but can’t change the original or read the notes.
6. Restart the server and sign back in. Check the edited recipe, cancel a deletion and then confirm. An empty cookbook should stay empty after restarting.

Run `npm test` in the main folder for the form and search tests. The [API guide](backend/README.md) also explains how to check permissions with two accounts.

## Project files

- [Screen flow](docs/screen-flow.svg)
- [Database relationship](docs/database.svg)
- [API endpoints and example requests](backend/README.md)
- [Screenshots](docs/SCREENSHOTS.md)

## Testing and limits

I used Chrome on Windows with the Expo web build and a local Express server. I checked that the iOS and Android bundles build. I haven't tested the full flow in Expo Go or a native development build.

The app needs a connection to the API. I keep the token in memory, so closing or refreshing the app means logging in again. Tokens last one hour. Sharing is off by default. Switching it off removes a recipe from the feed. People who saved a copy can keep it. Refresh the feed to get new posts. Weekly rankings count copies saved in the last seven days that are still in cookbooks.

The app compresses photos and stores them with the recipe in PostgreSQL. This works for a small class project. A large feed would need separate photo storage and pagination.

## AI use

I used ChatGPT for the dish images and design ideas. I also used AI to help write and understand the code, adapt the MyTasksAPI examples, test the app and prepare the documentation.
