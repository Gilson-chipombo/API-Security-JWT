const express = require('express');
const dotenv  = require('dotenv');
const helmet  = require('helmet');
const jwt     = require('jsonwebtoken');
const cors    = require('cors');
const rateLimit = require('express-rate-limit');
const bcrypt  = require('bcrypt');
//const { number } = require('zod');
const { id } = require('zod/locales');
const { token } = require('morgan');
const { isValid } = require('zod/v3');

dotenv.config();


app = express();

app.use(helmet());
app.use(express.json({limit: '100kb'}));
app.use(cors({origin: process.env.CORS_ORIGIN}));
const PORT = process.env.PORT || 3000;
const BCRYPT_SALT = parseInt(process.env.BCRY_SALT || '12');



const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    message: {error: "Too many trial. Try egain later after 5 minutes"}
});

const users = [
    { 
        id: 1,
        number: "935626001", 
        name: "Gilson",
        password: bcrypt.hashSync("12345", BCRYPT_SALT),
        role: "admin"
    },
    {
        id: 2, 
        number: "935626002", 
        name: "Maria",
        password: bcrypt.hashSync("12345", BCRYPT_SALT),
        role: "user"
    },
    {
        id: 3, 
        number: "935626003", 
        name: "Joao",
        password: bcrypt.hashSync("12345", BCRYPT_SALT),
        role: "user"
    },
];

const saldos = [
    {
        id: 1,
        number: "935626001",
        saldo: 12500,
        bonus_voz: 300,
        bonus_dados: 2.5
    },
    {
        id: 2,
        number: "935626002",
        saldo: 800,
        bonus_voz: 0,
        bonus_dados: 0.1
    },
    {
        id: 3,
        number: "935626003",
        saldo: 3500,
        bonus_voz: 120,
        bonus_dados: 1.0
    }
];

const JWT_SECRET = "codeFastAfricell2025@IamWinner";

function generateToken(user)
{
    const payload = {
        id: user.id,
        name: user.name,
        number: user.number,
        role: user.role
    };

    return jwt.sign(
        payload,
        JWT_SECRET,
        {expiresIn: "15m"}
    );
}

function authenticateToken(req, res, next){
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({error: "Token required"});

    jwt.verify(token, JWT_SECRET, (error, user) =>{
        if (error) return res.status(403).json({error: "Token invalid or expired"});
        req.user = user; // importante para proximas verificacoes
        next();
    });
}

// Routes 
app.use(loginLimiter);
app.post('/api/login', (req, res, next) =>{
    const {number, password} = req.body;
    
    const user = users.find(u => u.number === number);
    if (!user)
        return res.status(404).json({error: `${number} not found`});
    const isValidPassword = bcrypt.compareSync(password, user.password);
    if (!isValidPassword)
         return res.status(401).json({error: "Invalid Credentials"});
    const token = generateToken(user);
    res.status(200).json({success: "success", token: token});
});

app.get('/api/meu-saldo', (req, res) => {
  const saldo = saldos.find(s => s.number === req.user.number);
  if (!saldo) return res.status(404).json({ erro: "Saldo não encontrado" });

  const low_balance = saldo.saldo < 1000 || saldo.bonus_dados < 0.5;
  res.json({ ...saldo, low_balance });
});


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
