const express = require('express');
const dotenv  = require('dotenv');
const helmet  = require('helmet');
const jwt     = require('jsonwebtoken');
const cors    = require('cors');
const rateLimit = require('express-rate-limit');
const { max } = require('pg/lib/defaults');

dotenv.config();

app = express();

app.use(helmet());
app.use(cors({origin: process.env.CORS_ORIGIN}));
const PORT = process.env.PORT || 3000;

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {error: "Too trials. Try egain later after 5 minutes"}
});



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
