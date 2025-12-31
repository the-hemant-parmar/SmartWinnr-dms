require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const docRoutes = require("./routes/documents");

const app = express();

app.use(cors());

app.use((req, res, next) => {
	console.log("-------------------------------");
	console.log("REQUEST:", req.method, req.url);
	console.log("Headers:", req.headers);
	console.log("Body:", req.body);
	next();
});

app.use((err, req, res, next) => {
	console.error("GLOBAL ERROR:", err);
	res.status(500).json({ error: "Internal Server Error" });
});

app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose
	.connect(process.env.MONGO_URI)
	.then(() => console.log("MongoDB connected"))
	.catch((err) => console.error(err));

app.use("/api/auth", authRoutes);
app.use("/api/docs", docRoutes);

app.listen(process.env.PORT, () => console.log("Server started"));
