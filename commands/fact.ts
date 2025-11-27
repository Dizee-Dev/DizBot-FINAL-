import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const funFacts = [
  "Bananas are berries, but strawberries are not.",
  "Honey never spoils — archaeologists found 3000 year old honey still edible.",
  "Octopuses have three hearts.",
  "A group of flamingos is called a 'flamboyance'.",
  "You are more likely to be bitten by a person than a shark.",
];

const fact: Command = {
  name: "fact",
  description: "Random fun fact",
  async execute(message: Message) {
    const fact = funFacts[Math.floor(Math.random() * funFacts.length)];

    const factEmbed = new EmbedBuilder()
      .setTitle("💡 Fun Fact")
      .setDescription(fact)
      .setColor("#2ecc71")
      .setTimestamp();

    await message.channel.send({ embeds: [factEmbed] });
  },
};

export default fact;
