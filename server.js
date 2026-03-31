require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/wallet", require("./routes/wallet"));
app.use("/api/transfer", require("./routes/transfer"));
app.use("/api/exchange", require("./routes/exchange"));

app.listen(3000, () => console.log("Server running on port 3000"));