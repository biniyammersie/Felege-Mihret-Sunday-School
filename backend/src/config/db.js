/**
 * Database configuration placeholder.
 * Will be connected once the database engine and schema are selected.
 */
export const connectDatabase = async () => {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.log('Database not configured yet (DATABASE_URL is empty).');
    return null;
  }

  return dbUrl;
};
