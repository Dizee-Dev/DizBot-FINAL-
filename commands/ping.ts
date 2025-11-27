import { Message } from "discord.js";

export default {
  name: "ping",
  description: "Replies with Pong!",
  async execute(message: Message, _args: string[]) {
    await message.reply("Pong! 🏓");
  },
};
