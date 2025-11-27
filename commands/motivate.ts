import { Message } from "discord.js";
import type { Command } from "../index.ts";

const lines = [
  "You’re doing better than you think you are.",
  "Small progress is still progress. Keep going. 💪",
  "Future you is gonna be so glad you didn’t quit today.",
  "One step at a time. You’ve got this.",
];

const motivate: Command = {
  name: "motivate",
  description: "Send a motivational line",
  async execute(message: Message) {
    const line = lines[Math.floor(Math.random() * lines.length)];
    await message.channel.send(line);
  },
};

export default motivate;
