const {App} = require('@slack/bolt');

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true
});

// ---- CHANGE THESE 3 THINGS ----
const HELP_CHANNEL = "C0123456789";
// your help channel's ID
const ALLOWED_USERS = ["U0AAAAAAA", "U0BBBBBBB"]; // Slack user IDs of elinapande08 and swyaeta
const FAQ_LINK = "https://example.com/faq"; 

// your FAQ link
// -----------------------

// 1. When someone posts in the help channel, reply in a thread with the button
app.message(async ({ message, client }) => {
  if (message.channel !== HELP_CHANNEL) return;      // only the help channel
    if (message.subtype || message.bot_id) return; // ignore bots and edits
  if (message.thread_ts) return;                 // ignore replies inside threads

  await client.chat.postMessage({
    channel: message.channel,
    thread_ts: message.ts,     // this makes it reply in a thread
     text: "Someone should be along to help you soon!",
    blocks: [
        {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `someone should be along to help you soon but in the meantime i suggest you read the faq <${FAQ_LINK}|here> to make sure your question hasn't already been answered. if it has been, please hit the button below to mark it as resolved :D`,
        },
      },
      {
        type: "actions",
        elements: [
            {
                type: "button",
                text: {
                    type: "plain_text",
                    text: "Mark as Resolved",
                },
                style: "primary",
                action_id: "mark_resolved",
            },
        ],
        },
    ],
    });
});

// 2. When someone clicks the button, check if they're allowed to mark it as resolved
app.action("mark_resolved", async ({ body, ack, client }) => {