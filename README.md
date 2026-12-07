# Personal Expense Tracker

Personal Expense Tracker is a mobile app built with React Native, Expo and TypeScript for recording everyday spending. You can add an expense with a title, an amount and a category (Food, Transport, Bills or Other), and the app saves today's date with it automatically. Tapping an expense card loads it back into the form so you can edit it, and each card has a Delete option. A search bar finds expenses by title, filter chips narrow the list to one category, and the summary card at the top shows the total of whatever is currently shown.

All data is stored on the device in a local SQLite database using `expo-sqlite`, so expenses are kept after the app closes and no internet connection is needed. The database queries live in `src/db/database.ts`, and the main screen is `src/app/index.tsx`.
