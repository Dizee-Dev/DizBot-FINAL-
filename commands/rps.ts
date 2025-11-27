import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const rps: Command = {
  name: "rps",
  description: "Rock, paper, scissors",
  async execute(message: Message, args: string[]) {
    const choice = (args[0] || "").toLowerCase();
    const validChoices = ["rock", "paper", "scissors"];

    if (!validChoices.includes(choice)) {
      await message.reply("Usage: `!rps <rock|paper|scissors>`");
      return;
    }

    const botChoice = validChoices[Math.floor(Math.random() * validChoices.length)];

    let resultText = "";
    if (choice === botChoice) {
      resultText = "It's a **draw**!";
    } else if (
      (choice === "rock" && botChoice === "scissors") ||
      (choice === "paper" && botChoice === "rock") ||
      (choice === "scissors" && botChoice === "paper")
    ) {
      resultText = "You **win**! 🎉";
    } else {
      resultText = "You **lose**! 😢";
    }

    const rpsEmbed = new EmbedBuilder()
      .setTitle("🪨 Rock • 📄 Paper • ✂️ Scissors")
      .addFields(
        { name: "Your choice", value: choice, inline: true },
        { name: "My choice", value: botChoice, inline: true },
        { name: "Result", value: resultText }
      )
      .setColor("#8e44ad")
      .setTimestamp();

    await message.channel.send({ embeds: [rpsEmbed] });
  },
};

export default rps;
