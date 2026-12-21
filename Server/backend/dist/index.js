// import 'dotenv/config';
// import { drizzle } from 'drizzle-orm/postgres/neon-http';/
import express from 'express';
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    res.send('phuk ');
});
app.listen(port, () => {
    console.log(`App is listining on port :${port}`);
});
// const db = drizzle(process.env.DATABASE_URL!);
