import { Message, EmbedBuilder } from "discord.js";
import type { Command } from "../index.ts";

const catImages = [
  "https://i.imgur.com/Jq4qO2p.jpeg",
  "https://i.imgur.com/3QdQY4d.jpeg",
  "https://i.imgur.com/8eQKX9U.jpeg",
];

const cat: Command = {
  name: "cat",
  description: "Random cat image",
  async execute(message: Message) {
    const url = catImages[Math.floor(Math.random() * catImages.length)];

    const embed = new EmbedBuilder()
      .setTitle("🐱 Random Cat")
      .setImage(url)
      .setColor("#e67e22");

    await message.channel.send({ embeds: [embed] });
  },
};

export default cat;
