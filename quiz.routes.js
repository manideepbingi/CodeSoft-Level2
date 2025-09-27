const express = require('express');
const Quiz = require('./quiz.model');
const router = express.Router();

router.post('/quizzes', async (req, res) => {
  const quiz = new Quiz(req.body);
  await quiz.save();
  res.send(quiz);
});

router.get('/quizzes', async (req, res) => {
  const quizzes = await Quiz.find();
  res.send(quizzes);
});

module.exports = router;
// Add in server.js: app.use('/api', require('./quiz.routes'));
