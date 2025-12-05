const express = require('express');
const dotenv  = require('dotenv');
const helmet  = require('helmet');
const jwt     = require('jsonwebtoken');
const cors    = require('cors');
const rateLimit = require('express-rate-limit');
const { max } = require('pg/lib/defaults');
const bcrypt  = require('bcrypt');
const { number } = require('zod');

dotenv.config();

app = express();

app.use(helmet());
app.use(cors({origin: process.env.CORS_ORIGIN}));
const PORT = process.env.PORT || 3000;

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {error: "Too many trial. Try egain later after 5 minutes"}
});

const users = [
    { 
        number: "935626001", 
        name: "Gilson",
        password: bcrypt.hashSync("12345", 10),
        role: "admin"
    },
     { 
        number: "935626002", 
        name: "Maria",
        password: bcrypt.hashSync("12345", 10),
        role: "user"
    },
     { 
        number: "935626003", 
        name: "Joao",
        password: bcrypt.hashSync("12345", 10),
        role: "user"
    },
]



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
