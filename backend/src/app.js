// create server
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');


const app = express();
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.post('/login', (req, res) => {
    res.send('Login route');
});

app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);


module.exports = app;