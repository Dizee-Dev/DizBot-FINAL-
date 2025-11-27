import { Message } from "discord.js";
import type { Command } from "../index.ts";

const gifs = [
  "https://media.tenor.com/2roX3uxz_68AAAAC/cat-bonk.gif",
  "https://media.tenor.com/6ZQzj7Z1xkYAAAAC/hype-dancing.gif",
  "https://media.tenor.com/7pKpZJYG1KsAAAAC/lets-go.gif",
];

const gif: Command = {
  name: "gif",
  description: "Random gif",
  async execute(message: Message) {
    const url = gifs[Math.floor(Math.random() * gifs.length)];
    await message.channel.send(url);
  },
};

export default gif;
