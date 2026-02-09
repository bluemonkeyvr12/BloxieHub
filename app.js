const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');

const app = express();

const DISCORD_BOT_TOKEN = 'YOUR_DISCORD_BOT_TOKEN_HERE';
const DISCORD_CHANNEL_ID = 'YOUR_CHANNEL_ID_HERE';

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });

client.once('ready', () => {
  console.log(`Discord bot logged in as ${client.user.tag}`);
});

client.login(DISCORD_BOT_TOKEN);

// Serve JSON body
app.use(express.json());

// Serve the HTML page at root
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>BloxieHub | Copy Games</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap');
  body {
    margin: 0;
    background: #111a2c;
    font-family: 'Fredoka One', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #e0e0e0;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 40px;
    background: linear-gradient(90deg, #0078ff, #00a0ff);
    box-shadow: 0 4px 12px rgba(0, 120, 255, 0.6);
    user-select: none;
  }
  header .logo {
    font-size: 28px;
    color: white;
    letter-spacing: 2px;
  }
  nav a {
    color: white;
    text-decoration: none;
    margin-left: 28px;
    font-weight: 600;
    font-size: 16px;
    transition: color 0.3s;
  }
  nav a:hover {
    color: #ffd700;
    text-shadow: 0 0 6px #ffd700;
  }
  main {
    display: flex;
    justify-content: center;
    margin-top: 70px;
  }
  .copy-container {
    background: #1b2a4a;
    padding: 36px 48px;
    border-radius: 16px;
    width: 380px;
    box-shadow: 0 0 24px rgba(0, 168, 255, 0.7);
    border: 2px solid #0078ff;
  }
  .copy-container h2 {
    margin-top: 0;
    margin-bottom: 28px;
    font-weight: 700;
    font-size: 26px;
    color: #ffd700;
    text-align: center;
    text-shadow: 0 0 6px #ffd700;
  }
  .copy-container input[type="text"] {
    width: 100%;
    padding: 14px 18px;
    background: #0f1a3a;
    border: 2px solid #00a0ff;
    border-radius: 12px;
    color: #d0eaff;
    font-size: 16px;
    outline: none;
    transition: border-color 0.3s;
    box-shadow: inset 0 0 8px #0078ff55;
  }
  .copy-container input[type="text"]::placeholder {
    color: #6688cc;
  }
  .copy-container input[type="text"]:focus {
    border-color: #ffd700;
    box-shadow: 0 0 12px #ffd700;
  }
  .copy-container button {
    margin-top: 30px;
    width: 100%;
    padding: 16px;
    background: linear-gradient(90deg, #00a0ff, #0056cc);
    border: none;
    border-radius: 14px;
    font-weight: 800;
    font-size: 18px;
    color: white;
    cursor: pointer;
    box-shadow: 0 0 12px #00a0ff;
    transition: background 0.3s, box-shadow 0.3s;
    text-transform: uppercase;
  }
  .copy-container button:hover {
    background: linear-gradient(90deg, #ffd700, #ffaa00);
    box-shadow: 0 0 18px #ffcc00;
    color: #111;
  }
</style>
</head>
<body>

<header>
  <div class="logo">BloxieHub</div>
  <nav>
    <a href="#">Home</a>
    <a href="#">Products</a>
  </nav>
</header>

<main>
  <div class="copy-container">
    <h2>Copy Games</h2>
    <input id="gameFileInput" type="text" placeholder="Enter game file" />
    <button id="copyButton">Copy Game!</button>
  </div>
</main>

<script>
  const button = document.getElementById('copyButton');
  const input = document.getElementById('gameFileInput');

  button.addEventListener('click', async () => {
    const gameFile = input.value.trim();
    if (!gameFile) {
      alert("Please enter a game file.");
      return;
    }

    try {
      const response = await fetch('/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameFile })
      });
      if (response.ok) {
        alert('Game info sent to Discord!');
        input.value = '';
      } else {
        alert('Failed to send message.');
      }
    } catch (err) {
      alert('Error sending message.');
      console.error(err);
    }
  });
</script>

</body>
</html>
  `);
});

// Handle incoming POST to send message to Discord
app.post('/send', async (req, res) => {
  const { gameFile } = req.body;
  if (!gameFile) {
    return res.status(400).send('Missing gameFile');
  }

  try {
    const channel = await client.channels.fetch(DISCORD_CHANNEL_ID);
    if (!channel) return res.status(500).send('Discord channel not found');

    await channel.send(`🎮 New game copy request: **${gameFile}**`);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to send message');
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
