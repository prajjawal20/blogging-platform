const express = require('express');
const Comment = require('../models/Comment');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/:postId', async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId });
  res.json(comments);
});

router.post('/', auth, async (req, res) => {
  const comment = new Comment({
    postId: req.body.postId,
    commenter: req.user.username,
    text: req.body.text
  });
  await comment.save();
  res.json(comment);
});

module.exports = router;
