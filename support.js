require("dotenv").config();

const {App} = require('@slack/bolt');

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true
});


const HELP_CHANNEL = process.env.SLACK_CHANNEL_ID;
const ALLOWED_USERS = ["D0ARMKY8GAZ", "D0C7K08MRMF"]; 
const FAQ_LINK = "https://hackclub.enterprise.slack.com/docs/T0266FRGM/F0CKCV7K78X"; 


//reply in a thread with the button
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

//  When someone clicks the button, check if they're allowed to mark it as resolved
app.action("mark_resolved", async ({ body, ack, client }) => {
    await ack();

    // for not allowed
    if (!ALLOWED_USERS.includes(body.user.id)) {
        await client.chat.postEphemeral({
            channel: body.channel.id,
            user: body.user.id,
            thread_ts: body.message.thread_ts,
            text: "Sorry, only the helpers can mark this as solved.",
        });
        return;
    }

    // for allowed
    await client.chat.update({
    channel: body.channel.id,
    ts: body.message.ts,
    text: "Marked as resolved.",
    blocks: [
        {
            type: "section",
            text: { type: "mrkdwn", text: `:white_check_mark: Marked as resolved by <@${body.user.id}>` },
        },
    ],
  });

});


(async () => {
  await app.start();
  console.log("Bot is running!");
})();

     