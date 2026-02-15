export const logServerStart = (port: number) => {
    console.log(`Server running on http://localhost:${port}`);
};

export const logDatabaseConnected = () => {
    console.log(`Connected to the DB`);
};
export const logDatabaseConnectionError = (message: string) => {
    console.log(`Error connecting to the database:`, message);
};
