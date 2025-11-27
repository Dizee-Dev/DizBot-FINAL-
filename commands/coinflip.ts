import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const coinflip: Command = {
  name: "coinflip",
  description: "Flip a coin",
  async execute(message: Message) {
    const result = Math.random() < 0.5 ? "Heads" : "Tails";

    const coinflipEmbed = new EmbedBuilder()
      .setTitle("🪙 Coin Flip")
      .setDescription(`The coin landed on **${result}**!`)
      .setColor("#f39c12")
      .setTimestamp();

    await message.channel.send({ embeds: [coinflipEmbed] });
  },
};

export default coinflip;
