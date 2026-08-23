import express from "express";
const web = express();

const PORT = 2026;


web.get("/home", (req, res) => {
    res.send("Welcome to the home page!");
});

web.get("/contact-us", (req, res) => {
    res.send("Contact us");
});

web.get("/about", (req, res) => {
    res.send("about us");
});

web.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});