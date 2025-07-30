

const getUserByEmail = 'SELECT * FROM users WHERE email = $1';

const insertUser = `
  INSERT INTO users (
    first_name, last_name, dob, address, place,
    city, district, state, email, phone, password
  )
  VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
  RETURNING id
`;

module.exports = {
  getUserByEmail,
  insertUser,
};
