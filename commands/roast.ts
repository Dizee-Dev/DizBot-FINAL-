import { Message } from "discord.js";
import type { Command } from "../index.ts";

const roasts = [
  "I’ve seen AI bots with better aim than you.",
  "Your ping is lower than your IQ, what’s the excuse?",
  "Even NPCs are judging you right now.",
  "If missing shots was a talent, you’d be famous.",
];

const roast: Command = {
  name: "roast",
  description: "Light banter roast (fun)",
  async execute(message: Message, args: string[]) {
    const target = message.mentions.users.first() || message.author;
    const line = roasts[Math.floor(Math.random() * roasts.length)];

    await message.channel.send(`${target}, ${line}`);
  },
};

export default roast;
