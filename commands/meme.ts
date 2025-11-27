import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";
import fetch from "node-fetch";

const funMemesApiUrl = "https://meme-api.com/gimme";

const meme: Command = {
  name: "meme",
  description: "Random meme",
  async execute(message: Message) {
    try {
      const response = await fetch(funMemesApiUrl);
      const data = (await response.json()) as any;

      const memeEmbed = new EmbedBuilder()
        .setTitle(data.title || "Random Meme")
        .setURL(data.postLink || "https://reddit.com")
        .setImage(data.url)
        .setFooter({
          text: data.subreddit ? `From r/${data.subreddit}` : "Meme",
        })
        .setColor("#ff9ff3")
        .setTimestamp();

      await message.channel.send({ embeds: [memeEmbed] });
    } catch (err) {
      console.error(err);
      await message.reply("I couldn't fetch a meme right now. Try again later.");
    }
  },
};

export default meme;
