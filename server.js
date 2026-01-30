const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

// -------------------- ADD USER --------------------
app.post("/user", (req, res) => {
    const newUser = req.body;

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        const emailExists = users.some((user) => user.email === newUser.email);
        if (emailExists) {
            return res.status(400).json({ message: "Email already exists." });
        }

        users.push(newUser);

        fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
            if (err) return res.status(500).json({ message: "Error writing file." });
            res.status(201).json({ message: "User added successfully." });
        });
    });
});

// -------------------- UPDATE USER --------------------
app.patch("/user/:id", (req, res) => {
    const userId = req.params.id;
    const updatedData = req.body;

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        const userIndex = users.findIndex((user) => user.id == userId);
        if (userIndex === -1) {
            return res.status(404).json({ message: "User not found." });
        }

        users[userIndex] = {...users[userIndex], ...updatedData };

        fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
            if (err) return res.status(500).json({ message: "Error writing file." });
            res.json({ message: "User updated successfully." });
        });
    });
});

// -------------------- DELETE USER --------------------
app.delete("/user/:id", (req, res) => {
    const userId = req.params.id || req.body.id;

    if (!userId) {
        return res.status(400).json({ message: "User ID is required." });
    }

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        const userIndex = users.findIndex((user) => user.id == userId);
        if (userIndex === -1) {
            return res.status(404).json({ message: "User not found." });
        }

        users.splice(userIndex, 1);

        fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
            if (err) return res.status(500).json({ message: "Error writing file." });
            res.json({ message: "User deleted successfully." });
        });
    });
});

// -------------------- GET USER BY NAME --------------------
app.get("/user/getByName", (req, res) => {
    const userName = req.query.name;

    if (!userName) {
        return res
            .status(400)
            .json({ message: "Name query parameter is required." });
    }

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        if (!Array.isArray(users)) {
            return res.status(500).json({ message: "User data is not an array." });
        }

        const user = users.find(
            (u) => u.name.toLowerCase() === userName.toLowerCase(),
        );

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        res.json(user);
    });
});
// -------------------- GET ALL USERS --------------------
app.get("/user/getAll", (req, res) => {
    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        if (!Array.isArray(users)) {
            return res.status(500).json({ message: "User data is not an array." });
        }

        res.json(users);
    });
});
// -------------------- FILTER USERS BY MINIMUM AGE --------------------
app.get("/user/filterByAge", (req, res) => {
    const minAge = parseInt(req.query.minAge);

    if (isNaN(minAge)) {
        return res.status(400).json({
            message: "minAge query parameter is required and must be a number.",
        });
    }

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        if (!Array.isArray(users)) {
            return res.status(500).json({ message: "User data is not an array." });
        }

        const filteredUsers = users.filter((u) => u.age >= minAge);

        res.json(filteredUsers);
    });
});
// -------------------- GET USER BY ID --------------------
app.get("/user/:id", (req, res) => {
    const userId = req.params.id;

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) return res.status(500).json({ message: "Error reading file." });

        let users = [];
        try {
            users = data ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ message: "Error parsing JSON." });
        }

        if (!Array.isArray(users)) {
            return res.status(500).json({ message: "User data is not an array." });
        }

        const user = users.find((u) => u.id == userId);

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        res.json(user);
    });
});

// -------------------- START SERVER --------------------
app.listen(3000, () => {
    console.log("Server running on port 3000");
});