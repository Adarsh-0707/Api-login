const pool = require('../Config/db');
const { hashPassword, verifyPassword } = require('../Utils/passwordHelper');
const generateToken = require('../Utils/jwtHandler');
const authQueries = require('../Queries/login');

exports.signup = async (req, res) => {
  try {
    const {
      first_name, last_name, dob, address, place,
      city, district, state, email, phone, password
    } = req.body;

    const existingUser = await pool.query(authQueries.getUserByEmail, [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashed = hashPassword(password);

    const result = await pool.query(authQueries.insertUser, [
      first_name, last_name, dob, address, place,
      city, district, state, email, phone, hashed
    ]);

    const token = generateToken(result.rows[0].id);

    res.status(201).json({ message: 'User registered successfully', token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(authQueries.getUserByEmail, [email]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = result.rows[0];

    const isMatch = verifyPassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user.id);

    res.status(200).json({ message: 'Login successful', token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
