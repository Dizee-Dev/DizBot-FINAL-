import { Message, EmbedBuilder } from "discord.js";
import type { Command } from "../index.ts";

const responses = [
  "It is certain.",
  "Without a doubt.",
  "You may rely on it.",
  "Ask again later.",
  "Reply hazy, try again.",
  "Don't count on it.",
  "My reply is no.",
  "Very doubtful.",
];

const eightBall: Command = {
  name: "8ball",
  description: "Ask the magic 8-ball a question",
  async execute(message: Message, args: string[]) {
    if (!args.length) {
      return message.reply("Ask a question: `!8ball will I get the dub?`");
    }

    const answer = responses[Math.floor(Math.random() * responses.length)];

    const embed = new EmbedBuilder()
      .setTitle("🎱 Magic 8-Ball")
      .addFields(
        { name: "Question", value: args.join(" ") },
        { name: "Answer", value: answer }
      )
      .setColor("#2c3e50")
      .setTimestamp();

    await message.channel.send({ embeds: [embed] });
  },
};

export default eightBall;
