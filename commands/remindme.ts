import { Message } from "discord.js";
import type { Command } from "../index.ts";

const remindme: Command = {
  name: "remindme",
  description: "Set a reminder",
  async execute(message: Message, args: string[]) {
    if (args.length < 2) {
      return message.reply(
        "Usage: `!remindme <time> <message>`\nExample: `!remindme 10m restart the server`"
      );
    }

    const timeArg = args[0];
    const reminderText = args.slice(1).join(" ");

    const match = timeArg.match(/^(\d+)([smh])$/i);
    if (!match) {
      return message.reply(
        "Invalid time format. Use formats like `10s`, `5m`, or `1h`."
      );
    }

    const amount = parseInt(match[1], 10);
    const unit = match[2].toLowerCase();

    let ms = 0;
    if (unit === "s") ms = amount * 1000;
    if (unit === "m") ms = amount * 60 * 1000;
    if (unit === "h") ms = amount * 60 * 60 * 1000;

    if (ms <= 0 || ms > 24 * 60 * 60 * 1000) {
      return message.reply("Time must be between 1 second and 24 hours.");
    }

    await message.reply(`Okay, I'll remind you in **${timeArg}**: \`${reminderText}\``);

    setTimeout(async () => {
      try {
        await message.author.send(
          `Reminder from **${message.guild?.name || "the server"}**:\n> ${reminderText}`
        );
      } catch {
        try {
          await message.channel.send(`${message.author}, reminder: ${reminderText}`);
        } catch (err) {
          console.error("Failed to send reminder:", err);
        }
      }
    }, ms);
  },
};

export default remindme;
