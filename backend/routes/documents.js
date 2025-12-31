const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/auth");
const Document = require("../models/Document");
const Version = require("../models/Version");

const upload = multer({ dest: "uploads/" });

router.post("/upload", auth, upload.single("file"), async (req, res) => {
	const doc = await new Document({
		title: req.body.title,
		tags: req.body.tags?.split(",") || [],
		owner: req.user.id,
	}).save();

	const ver = await new Version({
		document: doc._id,
		filename: req.file.path,
		originalName: req.file.originalname,
		uploader: req.user.id,
	}).save();

	doc.versions.push(ver._id);
	await doc.save();

	res.json(doc);
});

router.get("/", auth, async (req, res) => {
	const docs = await Document.find({ $text: { $search: req.query.q || "" } });
	res.json(docs);
});

module.exports = router;
