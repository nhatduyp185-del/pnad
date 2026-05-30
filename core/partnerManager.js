const fs = require("fs");

const FILE = "./data/partners.json";
const PENDING_FILE = "./data/pending.json";

// ===== PARTNERS =====

function getData() {
    try {
        if (!fs.existsSync(FILE)) return [];

        const raw = fs.readFileSync(FILE, "utf8").trim();

        if (!raw) return [];

        return JSON.parse(raw);
    } catch (err) {
        console.log("⚠️ partners.json corrupted");

        fs.writeFileSync(FILE, "[]", "utf8");

        return [];
    }
}

function saveData(data) {
    fs.writeFileSync(
        FILE,
        JSON.stringify(data, null, 2),
        "utf8"
    );
}

function addPartner(server) {
    const data = getData();

    data.push({
        name: server.name,
        invite: server.invite,
        time: new Date().toISOString()
    });

    saveData(data);
}

// ===== PENDING =====

function getPending() {
    try {
        if (!fs.existsSync(PENDING_FILE))
            return [];

        const raw =
            fs.readFileSync(
                PENDING_FILE,
                "utf8"
            ).trim();

        if (!raw) return [];

        return JSON.parse(raw);
    } catch {
        fs.writeFileSync(
            PENDING_FILE,
            "[]",
            "utf8"
        );

        return [];
    }
}

function savePending(data) {
    fs.writeFileSync(
        PENDING_FILE,
        JSON.stringify(data, null, 2),
        "utf8"
    );
}

function addPending(data) {
    const pending = getPending();

    const item = {
        id: Date.now().toString(),
        ...data
    };

    pending.push(item);

    savePending(pending);

    return item;
}
function addPartner(server) {
    if (!server?.name || !server?.invite) return;

    const data = getData();

    data.push({
        name: server.name,
        invite: server.invite,
        time: new Date().toISOString()
    });

    saveData(data);
}

module.exports = {
    getData,
    addPartner,
    getPending,
    savePending,
    addPending
};
