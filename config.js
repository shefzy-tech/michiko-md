const chalk = require('chalk');
const dotenv = require('dotenv');
const moment = require('moment-timezone');

dotenv.config();

const config = {
botName: process.env.BOT_NAME || 'Michiko MD',
botOwner: process.env.BOT_OWNER_NUMBER || '2349028711461',
SESSION_NAME : 'michiko_session',
SESSION_ID: process.env.SESSION_ID || '',// ← add session id this line
botOwnerNumber: '2349028711461',  // Your WhatsApp number 
botVersion: '3.1.0',
productBrand: 'ᴘʀᴏᴅᴜᴄᴛ ᴏꜰ ᴍɪᴄʜɪᴋᴏ ɪɴᴄ',
acrcloudKey: "87fb4d81077e8131bb3bb4d9a4296c08",
acrcloudSecret: "zlrmO8NaEaM60g1SL5xN13JcvXnKHIY5LXageOxV",
acrcloudHost: 'identify-eu-west-1.acrcloud.com',
michikoGroqApiKey: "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",
michikoMistralApiKey: "WobLJIUXpTSDjOx6emRq8ZlusOAmq39M",
michikoSerperApiKey: "48632d15f3fb972c9052c043cee1416c7d73c6f1",
tmdbApiKey: "15d2ea6d0dc1d476efbca3eba2b9bbfb",
tenorApiKey: "AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ",
OwnerId : '8769391452',
stickerPackname: 'MICHIKO BOT INC.',
stickerAuthor: 'Mr Shefzy',
telegramBotToken: "8703854970:AAHX23e0bulgI4nn1d5CV9vaQyyi0k1w9XM",
imgbbApiKey: "91959a46477e0ff91187fe486695d27f", //  api.imgbb.com
    // Timezone
    timezone: 'Africa/Lagos', 
    
    // Group & Channel Settings
    autoJoinGroup: true, 
    autoJoinChannel: true,
    groupInviteLink: 'https://chat.whatsapp.com/EmyhBml7pRcK9COyHk2Dfg?s=cl&p=a&ilr=0&amv=1',
    channelJid: '120363424622834872@newsletter,120363407753743091@newsletter',
devNumber: '2349028711461',   
removeBgApiKey: "EjbUZznRavViVPC9MMMX1Phr",  
hostName: 'Pterodactyl',       
weatherApiKey: "c1635b40a2ca92ed8222da78629efe2a",  // openweathermap.org
omdbApiKey: "ce6c76c4",               // omdbapi.com
pixabayApiKey: "55409910-486de7449dc028f4cfd2586ff",  // pixabay.com/api
auddApiKey: "ce5916b0bd8de7ef25ccf1a20e44103b", // audd.io
googleApiKey: "AIzaSyCB2E7Wh2FFS9RtT3f7CtWzgQXb44ORZHQ",           // console.developers.google.com
geminiApiKey: "AIzaSyD6Qxw1tsRM-XM8xmmVBQ_o4FPQh7D66ZY",      // aistudio.google.com — FREE
deepseekApiKey: "sk-15b6094cf1184c28a8c9624148a61b67",    // platform.deepseek.com — very cheap
groqApiKey: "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",        // console.groq.com — FREE (fastest)
togetherApiKey: "tgp_v1_7qV9JXFvCwv4pRIHyS-g8T8OyUlzeFnb9_YjwMuRjA0",    // api.together.xyz — FREE tier
youtubeApiKey: "AIzaSyBq9jRyCFiAC37kVtj487kHF08kmXm1H9M",     // for ytsearch (optional)
footballApiKey: "b38d864392594b14ab005f7b2e36052e",    // football-data.org (optional)
newsdataApiKey: "pub_9156ad40147346ec8a93ec75c5e03174",    // newsdata.io (optional)
    // Session
    sessionName: process.env.SESSION_NAME || 'michiko_session',
    
// Console Colors
    colors: {
        success: chalk.green,
        error: chalk.red, 
        info: chalk.blue, 
        warning: chalk.yellow,
        debug: chalk.magenta
    },
    
    // Logger Function
    logger: (type, message, data = null) => {
        const timestamp = moment().tz(config.timezone).format('YYYY-MM-DD HH:mm:ss');
        const color = config.colors[type] || chalk.white;
        
        console.log(
            color(`[${timestamp}] [${type.toUpperCase()}]`),
            chalk.white(message)
        );
        
        if (data) {
            console.log(chalk.gray(JSON.stringify(data, null, 2)));
        }
    }
};

module.exports = config;