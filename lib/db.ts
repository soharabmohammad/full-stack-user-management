import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'user_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function getConnection() {
  return pool.getConnection();
}

export async function executeQuery<T>(
  query: string,
  values?: any[]
): Promise<T[]> {
  const connection = await getConnection();
  try {
    const [results] = await connection.execute(query, values);
    return results as T[];
  } finally {
    connection.release();
  }
}

export default pool;
