# DishBook

[GitHub repository](https://github.com/aseelyassin/DishBook)

I made DishBook to keep recipes I want to cook again in one place. I can browse six sample recipes, search by name or ingredient, and filter by category. I can also add, edit, and delete recipes. Changes are saved on the device.

## How to run it

Install Node.js 22 or later. Open the project folder in a terminal and run:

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

The login uses mock credentials. Recipes are saved locally, so they don’t sync between devices. The app has no backend or recipe sharing.

## Screen flow and screenshots

- [Screen-flow diagram](docs/SCREEN-FLOW.md)
- [Screenshots of the six main screens](docs/SCREENSHOTS.md)

## Testing

I tested the app in a web browser on Windows using Expo’s web build. I didn’t test it on a phone using Expo Go or a development build.

## Submitted version

I made the ZIP from the exact commit tagged [`final-submission`](https://github.com/aseelyassin/DishBook/tree/final-submission).

## AI disclosure

I used AI to learn and understand the code and to help with the app’s design, including the logo. I used ChatGPT to generate the dish images.
