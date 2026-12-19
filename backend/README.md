# Testing the DishBook API

Start the server using the [setup instructions](../README.md). In Postman, add each path to `http://localhost:3000`.

| Method | Path | What it does | Needs a token |
| --- | --- | --- | --- |
| GET | `/` | Check that the server is running | No |
| POST | `/users` | Create an account | No |
| POST | `/auth` | Log in and get a token | No |
| GET | `/recipes` | List my recipes | Yes |
| GET | `/recipes/:id` | Open one recipe | Yes |
| POST | `/recipes` | Add a recipe | Yes |
| PATCH | `/recipes/:id` | Edit a recipe | Yes |
| DELETE | `/recipes/:id` | Delete a recipe | Yes |
| GET | `/feed` | Get shared recipes, weekly save counts and the cooks I follow | Yes |
| POST | `/feed/:id/save` | Save my own private copy of another cook’s recipe | Yes |
| PUT | `/feed/following/:id` | Follow a cook by user ID | Yes |
| DELETE | `/feed/following/:id` | Stop following a cook | Yes |

For protected requests, the app sends `Authorization: Bearer <token>`. The server uses the ID from the login token to check who owns the recipe.

Registration and recipe creation return `201`. Deleting a recipe or unfollowing a cook returns `204` with no body. Other successful requests return `200`. Errors include a JSON `error` message. Invalid input returns `400`, a missing or expired token returns `401`, and a duplicate email returns `409`.

## Try it with two accounts

1. Send a JSON body to `POST /users`. Replace the example password with your own test password of at least 8 characters.

   ```json
   {
     "name": "Maya",
     "email": "maya@example.com",
     "password": "your-test-password"
   }
   ```

2. Send just the email and password to `POST /auth`. Copy the returned token. In Postman, choose **Authorization → Bearer Token** for the recipe requests and paste the token. It lasts one hour.
3. Check that `GET /recipes` returns `[]`. Send this body to `POST /recipes` and keep the returned ID.

   ```json
   {
     "name": "Labneh Toast",
     "category": "Breakfast",
     "minutes": 5,
     "difficulty": "Easy",
     "ingredients": ["1 slice of bread", "2 tbsp labneh", "Olive oil"],
     "instructions": ["Toast the bread.", "Spread the labneh and add olive oil."]
   }
   ```

4. Replace `:id` with the ID. Send `{"minutes": 8}` to `PATCH /recipes/:id`. Restart the server and check the time with `GET /recipes/:id`.
5. Register and log in with a different email. With the second token, the same recipe should return `404` for viewing, editing and deleting.
6. Switch back to the first token. Delete the recipe and check that the list stays empty after another restart.
