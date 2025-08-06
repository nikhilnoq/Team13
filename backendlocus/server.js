    const express = require('express');
// const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const connectdb= require('./db/dbconnection');

dotenv.config();
connectdb();

const app = express();
// const server = http.createServer(app);
// const { Server } = require('socket.io');
// const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// Inject socket.io into req
// app.use((req, res, next) => {
//   req.io = io;
//   next();
// });
const userroutes=require('./routes/userroutes');
const eventroutes=require('./routes/eventroutes');
const regisroutes=require('./routes/regisroutes');
app.use('/api/auth', userroutes);
app.use('/api/events',eventroutes);
app.use('/api/register', regisroutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
