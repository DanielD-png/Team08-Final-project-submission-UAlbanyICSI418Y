const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const User = require('./UserSchema');
const ClassModel = require('./Class');

const app = express();

app.use(express.json());
app.use(cors());

const mongoString = "mongoDBserver://username:password@host:port/database"; // Replace with your actual MongoDB connection string
mongoose.connect(mongoString);

const database = mongoose.connection;
database.on('error', (error) => console.log(error));
database.once('connected', () => console.log('Database Connected!'));

app.listen(9000, () => {
  console.log('Server started on 9000');
});

app.post('/signup', async (req, res) => {
  try {
    const user = new User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: (req.body.email || '').trim().toLowerCase(),
      password: req.body.password
    });
    const saved = await user.save();
    res.send(saved);
  } catch (error) {
    res.status(400).send('Error creating user');
  }
});

app.post('/login', async (req, res) => {
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password;
  try {
    const user = await User.findOne({ email: email });
    if (user && user.password === password) {
      res.send({ message: 'Login successful', userId: user._id });
    } else {
      res.send({ message: 'Login failed' });
    }
  } catch (error) {
    res.status(500).send('Error logging in');
  }
});

app.post('/classes', async (req, res) => {
  try {
    const userId = (req.body.userId || '').trim();
    const courseName = (req.body.courseName || '').trim();
    const letterGrade = (req.body.letterGrade || '').trim();
    const semester = (req.body.semester || 'Spring').trim();
    const credits = Number(req.body.credits);
    const year = Number(req.body.year);
    if (!userId || !courseName || !letterGrade || !semester || !Number.isFinite(credits) || credits <= 0 || !Number.isInteger(year) || year <= 0) {
      return res.status(400).send('Invalid or missing fields');
    }
    const saved = await ClassModel.create({
      user_id: userId,
      courseName,
      credits,
      letterGrade,
      year,
      semester
    });
    res.send(saved);
  } catch (error) {
    res.status(500).send(error.message || 'Error creating class');
  }
});

app.get('/classes', async (req, res) => {
  try {
    const userId = (req.query.userId || '').trim();
    if (!userId) return res.status(400).send('Missing userId');
    const list = await ClassModel.find({ user_id: userId });
    res.send(list);
  } catch (error) {
    res.status(500).send('Error fetching classes');
  }
});

app.put('/classes/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const userId = (req.body.userId || '').trim();
    const courseName = (req.body.courseName || '').trim();
    const letterGrade = (req.body.letterGrade || '').trim();
    const semester = (req.body.semester || 'Spring').trim();
    const credits = Number(req.body.credits);
    const year = Number(req.body.year);

    if (!userId || !courseName || !letterGrade || !semester || !Number.isFinite(credits) || credits <= 0 || !Number.isInteger(year) || year <= 0) {
      return res.status(400).send('Invalid or missing fields');
    }

    const updated = await ClassModel.findOneAndUpdate(
      { _id: id, user_id: userId },
      { courseName, credits, letterGrade, year, semester },
      { new: true }
    );

    if (!updated) return res.status(404).send('Not found');
    res.send(updated);
  } catch (error) {
    res.status(500).send('Error updating class');
  }
});

app.delete('/classes/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const userId = (req.query.userId || '').trim();
    if (!userId) return res.status(400).send('Missing userId');
    const deleted = await ClassModel.findOneAndDelete({ _id: id, user_id: userId });
    if (!deleted) return res.status(404).send('Not found');
    res.send({ ok: true });
  } catch (error) {
    res.status(500).send('Error deleting class');
  }
});
