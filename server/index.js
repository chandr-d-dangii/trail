const express = require('express');
const databaseConnection = require('./db');
const cors = require('cors');
const book  = require('./model/book.model');
const bookRouter = require('./routes/book.routes');
const authRouter = require('./routes/auth.routes');

databaseConnection();

const PORT =3000;
const app = express();

app.use(cors());
app.use(express.json());

// public root
app.get('/', (req, res) => {
    res.send("welcome to bookstore");
});

// mount auth endpoints before any protected routes
app.use('/auth', authRouter);
// books api
app.use('/books', bookRouter);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
