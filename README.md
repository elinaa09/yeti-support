# yeti-support

Slack bot for a help channel. It replies to every new question in a thread with the FAQ link and a "Mark as Resolved" button. Only helpers can click it.

<img width="786" height="483" alt="image" src="https://github.com/user-attachments/assets/3e049171-9f53-44ad-9cbd-494c220b5cf5" />

#Features
-Replies instantly in a thread when someone posts in the help channel
-Links to the FAQ so people can check if their question is already answered
-"Mark as Resolved" button that only chosen helpers can use
-Everyone else gets a private message only they can see
-Replaces the button with "Marked as resolved by @name" once clicked
-Ignores bots, edited messages, and replies inside threads
-Runs in Socket Mode, so no domain or public URL is needed

# Setup
1. Create a Slack app. Turn on Socket Mode, Interactivity, and the "message.channels" event.

2. Bot scopes: "chat:write", "channels:history". Install it and invite it to the channel.

3. Install and run:
git clone https://github.com/elinaa09/yeti-support.git
cd yeti-support
npm install
node support.js

4. Create a ".env" file (never commit it):
SLACK_BOT_TOKEN=xoxb-...
SLACK_APP_TOKEN=xapp-...
SLACK_CHANNEL_ID=C...

5. In "support.js", set "ALLOWED_USERS" to the helpers' user IDs (they start with U) and "FAQ_LINK".

# Hosting (Hack Club Nest)

ssh your-username@hackclub.app
git clone https://github.com/elinaa09/yeti-support.git
cd yeti-support && npm install
nano .env
npm install -g pm2
pm2 start support.js --name yeti-support
pm2 save

if wanna update later: "git pull && pm2 restart yeti-support"

