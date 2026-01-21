const express = require('express');
const { TwitterApi } = require('twitter-api-v2');
const app = express();

// 1. Connection Engine using your Secrets
const client = new TwitterApi({
  appKey: process.env.X_API_KEY,
  appSecret: process.env.X_API_SECRET,
  accessToken: process.env.X_ACCESS_TOKEN,
  accessSecret: process.env.X_ACCESS_SECRET,
});

app.get('/', async (req, res) => {
  try {
    // 2. Fetching your real X data (@itsabader)
    const me = await client.v2.me({ 
      "user.fields": ["public_metrics", "description", "profile_image_url"] 
    });
    const user = me.data;

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Identity Pro | Verified</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { background: #000; color: #fff; font-family: sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
          .card { background: linear-gradient(145deg, #0f0f0f, #050505); border: 1px solid #1a1a1a; border-top: 4px solid #3b82f6; width: 100%; max-width: 350px; border-radius: 40px; padding: 40px; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
        </style>
      </head>
      <body>
        <div class="card">
          <img src="${user.profile_image_url.replace('_normal', '')}" class="w-28 h-28 rounded-full mx-auto mb-6 border-4 border-blue-600 shadow-xl">
          <h1 class="text-3xl font-black italic tracking-tighter uppercase">@${user.username}</h1>
          <div class="mt-2 inline-block px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20 text-[10px] text-blue-400 font-bold uppercase tracking-widest">Digital Resident</div>

          <div class="grid grid-cols-2 gap-4 mt-8 py-6 border-y border-white/5">
            <div>
              <p class="text-[9px] text-gray-500 uppercase tracking-widest">Followers</p>
              <p class="text-2xl font-black">${user.public_metrics.followers_count}</p>
            </div>
            <div class="border-l border-white/5">
              <p class="text-[9px] text-gray-500 uppercase tracking-widest">Rank</p>
              <p class="text-2xl font-black text-blue-500 italic">ELITE</p>
            </div>
          </div>

          <p class="mt-6 text-sm text-gray-400 italic leading-relaxed">"${user.description || 'Verified Identity'}"</p>
          <div class="mt-10 text-[8px] text-gray-800 font-mono tracking-widest uppercase italic">Node Source: X_V2_API</div>
        </div>
      </body>
      </html>
    `);
  } catch (error) {
    // Detailed error handling to avoid white screen
    console.error("System Error:", error);
    res.status(500).send(`
      <body style="background:#000; color:#ff4444; font-family:sans-serif; text-align:center; padding-top:50px;">
        <h1 style="font-size:50px;">! ERROR !</h1>
        <p style="color:#666;">Check your Console/Shell for details.</p>
        <p style="border:1px solid #333; padding:20px; display:inline-block; border-radius:10px;">
          Reason: ${error.message}
        </p>
      </body>
    `);
  }
});

app.listen(3000, () => console.log('IDENTITY PRO SYSTEM ONLINE'));
