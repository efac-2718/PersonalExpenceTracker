import {type SQLiteDatabase} from 'expo-sqlite';

export async function addExpense(
    db: SQLiteDatabase,
    title: string,
    amount: number,
    category: string,
){
    const date = new Date().toISOString().split('T')[0];
    await db.runAsync(
        'INSERT INTO expenses (title, amount, category, date) VALUES (?,?,?,?)',
        [title, amount, category, date]
    )
}

export type Expense = {
    id: number;
    title: string;
    amount: number;
    category: string;
    date: string;
};

// Builds the WHERE part shared by the list and the total,
// so both always use the same filter and search.
function buildFilter(category: string, search: string) {
    const conditions: string[] = [];
    const params: string[] = [];

    if (category !== 'All') {
        conditions.push('category = ?');
        params.push(category);
    }

    if (search.trim() !== '') {
        conditions.push('title LIKE ?');
        params.push(`%${search.trim()}%`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    return { where, params };
}

export async function getFilteredExpenses(
    db: SQLiteDatabase,
    category: string,
    search: string
){
    const { where, params } = buildFilter(category, search);
    return await db.getAllAsync<Expense>(
        `SELECT * FROM expenses ${where} ORDER BY date DESC, id DESC`,
        params
    );
}

export async function updateExpense(
    db: SQLiteDatabase,
    id: number,
    title: string,
    amount: number,
    category: string
){
    await db.runAsync(
        'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
        [title, amount, category, id]
    );
}

export async function deleteExpense(db: SQLiteDatabase, id: number){
    await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}

export async function getFilteredTotal(
    db: SQLiteDatabase,
    category: string,
    search: string
){
    const { where, params } = buildFilter(category, search);
    const row = await db.getFirstAsync<{ total: number }>(
        `SELECT COALESCE(SUM(amount), 0) AS total FROM expenses ${where}`,
        params
    );
    return row?.total ?? 0;
}

