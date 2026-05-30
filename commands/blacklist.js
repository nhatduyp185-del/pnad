const fs = require("fs");

module.exports = {
    name: "blacklist",

    async execute(message, args) {
        if (!message.member.permissions.has("Administrator")) {
            return message.reply("🚫 No permission");
        }

        const id = args[0];
        if (!id) return message.reply("❌ Provide server ID/name");

        const db = JSON.parse(fs.readFileSync("./data/blacklist.json"));

        db.push(id);

        fs.writeFileSync("./data/blacklist.json", JSON.stringify(db, null, 2));

        message.reply("🚫 Added to blacklist");
    }
};