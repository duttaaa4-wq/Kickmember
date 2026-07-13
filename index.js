const { Client, GatewayIntentBits, PermissionsBitField } = require("discord.js");

const config = require("./config.json");

const client = new Client({
intents:[
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMessages,
GatewayIntentBits.MessageContent,
GatewayIntentBits.GuildMembers
]
});

client.once("ready",()=>{
console.log("Bot Online");
});

client.on("messageCreate",async(message)=>{

if(message.author.bot) return;

if(message.channel.id!==config.channelId) return;

try{

await message.delete();

await message.member.kick("Mengirim pesan pada channel terlarang");

}catch(err){

console.log(err);

}

});

client.login(config.token);
