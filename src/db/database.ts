import * as SQLite from 'expo-sqlite';

const db = await SQLite.openDatabaseAsync('expenses.db');

await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS expenses(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL
    );
`);

export async function addExpense(
    title: string,
    amount: number,
    category: string,
    date: string
){
    await db.runAsync(
        'INSERT INTO expenses (title, amount, category, date) VALUES (?,?,?,?)',
        [title, amount, category, date]
    )
}

export async function getFilteredExpenses(){}

export async function updateExpense(){

}   

export async function deleteExpense(){}

export async function getFilteredTotal(){}

