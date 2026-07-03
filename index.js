const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const PREFIXY = {
  "Pomocnik": "[POM]",
  "Moderator": "[MOD]",
  "Administrator": "[ADM]"
};

client.on("guildMemberUpdate", async (oldMember, newMember) => {
  const roles = newMember.roles.cache.map(r => r.name);

  let prefix = "";

  for (const role of roles) {
    if (PREFIXY[role]) {
      prefix = PREFIXY[role];
      break;
    }
  }

  if (prefix) {
    try {
      await newMember.setNickname(`${prefix} ${newMember.user.username}`);
    } catch (e) {
      console.log("Brak permisji do zmiany nicku");
    }
  }
});

client.on("ready", () => {
  console.log("Bot działa!");
});

client.login("TWOJ_TOKEN");
