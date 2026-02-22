const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const db_dir = __dirname;
const product_path = path.join(db_dir, "db.json");
const users_path = path.join(db_dir, "users.json");
const cities_path = path.join(db_dir, "cities.json");

const PORT = 5001;

const app = express();
app.use(express.json());

async function readJson(filePath) {
    try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
    } catch (err) {
    return [];
    }
}

async function writeJson(filePath, data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}


app.get("/product", async (req, res) => {
    const product = await readJson(product_path);
    res.json(product);
});

app.post("/product", async (req, res) => {
    try {
    if (!Array.isArray(req.body)) return res.status(400).json({ error: "Body must be array" });
    await writeJson(product_path, req.body);
    res.json({ success: true });
    } catch (err) {
    res.status(500).json({ error: err.message });
    }
});

// Users
app.get("/users", async (req, res) => {
    const users = await readJson(users_path);
    res.json(users);
});

app.post("/users", async (req, res) => {
    try {
    const users = await readJson(users_path);
    if (!Array.isArray(req.body)) return res.status(400).json({ error: "Body must be array" });
    const newUsers = [...users, ...req.body];
    await writeJson(users_path, newUsers);
    res.json({ success: true });
    }  catch (err) {
    res.status(500).json({ error: err.message });
    }
});

// Cities
app.get("/cities", async (req, res) => {
    const cities = await readJson(cities_path);
    res.json(cities);
});

app.post("/cities", async (req, res) => {
    try {
    const cities = await readJson(cities_path);
    if (!Array.isArray(req.body)) return res.status(400).json({ error: "Body must be array" });
    const newCities = [...cities, ...req.body];
    await writeJson(cities_path, newCities);
    res.json({ success: true });
    } catch (err) {
    res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`API запущен на порту ${PORT}`);
});
