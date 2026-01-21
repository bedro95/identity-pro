const express = require('express');
const { TwitterApi } = require('twitter-api-v2');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

const client = new TwitterApi({
  appKey: process.env.X_API_KEY,
  appSecret: process.env.X_API_SECRET,
  accessToken: process.env.X_ACCESS_TOKEN,
  accessSecret: process.env.X_ACCESS_SECRET,
});

app.get('/', async (req, res) => {
  try {
    const user = await client.v2.me({
      'user.fields': ['profile_image_url', 'description', 'public_metrics', 'username']
    });

    if (user.errors) {
      throw new Error('API returned errors');
    }

    const userData = {
      name: user.data.name,
      username: user.data.username,
      bio: user.data.description,
      profileImage: user.data.profile_image_url.replace('_normal', ''),
      followers: user.data.public_metrics.followers_count,
    };

    res.render('index', { user: userData });
  } catch (error) {
    console.error('X API Error:', error);
    res.render('error');
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Identity Pro running on port ${port}`);
});
