import { EmbedBuilder, Message } from "discord.js";
import type { Command } from "../index.ts";

const guessCmd: Command = {
  name: "guess",
  description: "Guess the number (1–100)",
  async execute(message: Message, args: string[]) {
    const guess = parseInt(args[0], 10);

    if (isNaN(guess) || guess < 1 || guess > 100) {
      return message.reply("Usage: `!guess <number between 1 and 100>`");
    }

    const secret = Math.floor(Math.random() * 100) + 1;

    let resultText = "";
    if (guess === secret) {
      resultText = "🎉 You guessed it exactly!";
    } else {
      resultText = `Nope! I was thinking of **${secret}**.`;
    }

    const guessEmbed = new EmbedBuilder()
      .setTitle("🔢 Guess the Number")
      .setDescription(resultText)
      .addFields({ name: "Your guess", value: `${guess}`, inline: true })
      .setColor("#1abc9c")
      .setTimestamp();

    await message.channel.send({ embeds: [guessEmbed] });
  },
};

export default guessCmd;
