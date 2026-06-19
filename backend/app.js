const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"))

const FILE = "users.json";

app.get("/users", (req, res) => {
    const data = fs.readFileSync(FILE);
    res.json(JSON.parse(data));
});

app.post("/users", (req, res) => {
    const users = JSON.parse(fs.readFileSync(FILE));

    users.push(req.body);

    fs.writeFileSync(FILE, JSON.stringify(users, null, 2));

    res.status(201).json({
        message: "User added"
    });
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

module.exports = app;
