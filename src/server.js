const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.json());

const mongodbPath = process.env.MONGO_URL; 

mongoose.connect(mongodbPath)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("MongoDB Error ❌", err));

app.get("/", (req, res) => {
  res.send("API is working ✅");
});

const notesRouter = require("./routes/Notes");
app.use("/api", notesRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
