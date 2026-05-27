const {
  Client,
  GatewayIntentBits
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once("ready", () => {
  console.log(`${client.user.tag} is online!`);
});

client.on("guildMemberAdd", member => {

  const channel = member.guild.channels.cache.find(
    ch => ch.name === "welcome"
  );

  if (!channel) return;

  channel.send(
    `Welcome ${member} 🎉 to ${member.guild.name}`
  );

});

client.login("MTUwOTE2NTcyMDUxNTExNzA2Ng.Gbh_8b.perJB05EDmG7QrVdg46JNE_hpLmsa__JmT2nhw");
