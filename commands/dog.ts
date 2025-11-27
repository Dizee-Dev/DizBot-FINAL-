import { Message, EmbedBuilder } from "discord.js";
import type { Command } from "../index.ts";

const dogImages = [
  "https://i.imgur.com/2WZtODZ.jpeg",
  "https://i.imgur.com/9G4FZ4M.jpeg",
  "https://i.imgur.com/8S6ZK0T.jpeg",
];

const dog: Command = {
  name: "dog",
  description: "Random dog image",
  async execute(message: Message) {
    const url = dogImages[Math.floor(Math.random() * dogImages.length)];

    const embed = new EmbedBuilder()
      .setTitle("🐶 Random Dog")
      .setImage(url)
      .setColor("#3498db");

    await message.channel.send({ embeds: [embed] });
  },
};

export default dog;
