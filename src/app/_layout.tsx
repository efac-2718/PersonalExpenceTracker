import { Stack } from 'expo-router';
import { SQLiteProvider, type SQLiteDatabase } from 'expo-sqlite';

async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="expenses.db" onInit={initializeDatabase}>
      <Stack
        screenOptions={{
          headerTitle: 'Expense Tracker'
       }}
      />
    </SQLiteProvider>
  );
}