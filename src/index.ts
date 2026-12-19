import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.message('meow', async ({ message, say }) => {
        await say(`meow :3nuke:`);
    });
    app.message('jolly', async ({ message, say }) => {
        await say(`who up they jolly rn :jolly:`);
    });
    app.command('/christmasoneweek', async ({ ack, respond }) => {
        await ack();
        await respond({
            response_type: 'in_channel',
            text: `<https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNBUYpywJiYWrtSlHstk0bYE4UELbB_AzXUddJumFIZbR5YAjvXANz35uP&s=10|image> \nCan you believe it guys? Christmas, just a week away! Christmas is in a week! Woohoo! I am so happy about this information. Christmas! Just a week away, oh wow. Can you believe it? Christmas! Just in a week! It got here so fast! Christmas! Just a week away!`,
        });
    });
    app.event('member_joined_channel', async ({ event, say }) => {
        await say(`happy holidays <@${event.user}>!`);
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your Slack app is running!');
})();