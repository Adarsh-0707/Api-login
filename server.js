const express = require('express');
const dotenv = require('dotenv');
dotenv.config({ path: './Config/config.env' });  // Correct usage


const authRoutes = require('./Routes/login');

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
