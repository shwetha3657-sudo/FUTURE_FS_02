const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  text: String,
  date: { type: Date, default: Date.now }
});

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  source: { type: String, required: true },
  status: {
    type: String,
    enum: ["new", "contacted", "converted"],
    default: "new"
  },
  notes: [noteSchema],
  followUpDate: Date
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);