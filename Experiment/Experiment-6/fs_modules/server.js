const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Home
app.get("/", (req, res) => {
    fs.readFile(path.join(__dirname, "home.html"), "utf8", (err, data) => {
        if (err) {
            res.send("Error reading home.html");
        } else {
            res.type("html");
            res.send(data);
        }
    });
});

// About
app.get("/about", (req, res) => {
    fs.readFile(path.join(__dirname, "about.html"), "utf8", (err, data) => {
        if (err) {
            res.send("Error reading about.html");
        } else {
            res.type("html");
            res.send(data);
        }
    });
});

// Contact
app.get("/contact", (req, res) => {
    fs.readFile(path.join(__dirname, "contact.html"), "utf8", (err, data) => {
        if (err) {
            res.send("Error reading contact.html");
        } else {
            res.type("html");
            res.send(data);
        }
    });
});

const PORT = Number(process.env.PORT) || 3006;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});