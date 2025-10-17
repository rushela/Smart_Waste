const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to DB (if MONGO_URI set)
connectDB();

// Sample routes
const sampleRoutes = require('./routes/sampleRoutes');
app.use('/api', sampleRoutes);

app.get('/', (req, res) => res.send({ ok: true, message: 'Smart Waste backend running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
