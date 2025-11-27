import { Message, Role } from "discord.js";
import type { Command } from "../index.ts";

const pingrole: Command = {
  name: "pingrole",
  description: "Ping a role with a message (staff only)",
  staffOnly: true,
  async execute(message: Message, args: string[]) {
    const role = message.mentions.roles.first() as Role | undefined;
    if (!role) {
      return message.reply("Usage: `!pingrole @role <message>`");
    }

    const text = args.slice(1).join(" ").trim();
    if (!text) {
      return message.reply("You must provide a message to send.");
    }

    await message.channel.send(`${role} ${text}`);
  },
};

export default pingrole;
