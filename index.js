const express = require("express");
const fetch = require("node-fetch");
const app = express();

// Endpoint to get follower count
app.get("/followers/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const response = await fetch(`https://friends.roblox.com/v1/users/${userId}/followers/count`);
    const data = await response.json();
    res.json({ followers: data.count });
  } catch (err) {
    console.error("Error fetching follower count:", err);
    res.json({ followers: -1 });
  }
});

// Health check
app.get("/", (req, res) => res.send("Server is running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
