const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: __dirname + '/.env' });
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth/student',   require('./routes/studentAuth'));
app.use('/api/auth/recruiter', require('./routes/recruiterAuth'));
app.use('/api/student',        require('./routes/student'));
app.use('/api/recruiter',      require('./routes/recruiter'));
app.use('/api/jobs',           require('./routes/jobs'));
app.use('/api/admin',          require('./routes/admin'));   
app.use('/api/feedback',       require('./routes/feedback'));
app.use('/api/messages',       require('./routes/message'));

app.get('/', (req, res) => res.json({ msg: 'Placement Portal API running' }));
app.get('/', (req, res) => res.json({ msg: 'Server running!' }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(5000, () => console.log('Server running on http://localhost:5000'));
  })
  .catch((err) => console.log('DB Error:', err));