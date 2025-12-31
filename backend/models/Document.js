const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: String,
  description: String,
  tags: [String],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sharedWith: [{ user: mongoose.Schema.Types.ObjectId, role: String }],
  versions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Version' }],
  updatedAt: { type: Date, default: Date.now }
});
schema.index({ title: 'text', description: 'text', tags: 'text' });
module.exports = mongoose.model('Document', schema);