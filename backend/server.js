import dotenv from 'dotenv';
dotenv.config(); // sabse pehle load karo ✅

import { app } from './src/app.js';
import { connectDB } from './src/db/db.js';


// Connect database
connectDB();

const PORT = process.env.PORT || 4000;


app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});