import express from 'express';
import cors from 'cors';
import foodRouter from './routes/food.route.js';
import userRouter from './routes/user.route.js';


const app = express();

// middleware
app.use(express.json());
app.use(cors());


// api endpoint
app.use("/api/food", foodRouter)
app.use("/images", express.static('uploads'))
app.use("/api/user", userRouter)

app.get('/', (req, res) => {
    res.send('API is running...');
});

export { app };
