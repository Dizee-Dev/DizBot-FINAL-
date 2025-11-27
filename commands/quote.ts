import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const quotes = [
  '"The best way to predict the future is to create it." – Peter Drucker',
  '"Do what you can, with what you have, where you are." – Theodore Roosevelt',
  '"Success is not final; failure is not fatal." – Winston Churchill',
  '"Believe you can and you\'re halfway there." – Theodore Roosevelt',
  '"Dream big. Start small. Act now." – Robin Sharma',
];

const quote: Command = {
  name: "quote",
  description: "Random inspirational quote",
  async execute(message: Message) {
    const q = quotes[Math.floor(Math.random() * quotes.length)];

    const quoteEmbed = new EmbedBuilder()
      .setTitle("📜 Inspirational Quote")
      .setDescription(q)
      .setColor("#f1c40f")
      .setTimestamp();

    await message.channel.send({ embeds: [quoteEmbed] });
  },
};

export default quote;
