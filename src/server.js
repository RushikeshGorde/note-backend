// // console.log("Server is running on port 3000");
// const express = require('express');
// const app = express();

// const mongoose = require('mongoose');
// mongoose.connect("mongodb+srv://rushikeshGorde:<Hwksonu@1145>@cluster0.upqzgdi.mongodb.net/notesdb").then(function(){
// app.get("/", function (req, res) {
//     res.send("Hello World");
// });

// app.get("/notes", function (req, res) {
//     res.send("This is notes page");
// });
// });

// //home page route


// app.listen(5000, function(){
//     console.log("Server is running on port 5000");
// });
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Note = require('./model/note');
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const mongodbPath = "mongodb+srv://rushikeshGorde:Hwksonu%401145@cluster0.upqzgdi.mongodb.net/notesdb";
mongoose.connect(mongodbPath)
    .then(() => {
        console.log("MongoDB Connected ✅");

        app.get("/", (req, res) => {
            const response = {
                message: "API is working properly"
            };
           
        });
        const notesRouter = require('./routes/Notes');
        app.use('/api', notesRouter);

        

    })
    .catch((err) => {
        console.log("❌ Error connecting to MongoDB:", err);
    });

// app.listen(5000, () => {
//     console.log("Server is running on port 5000");
// });

const PORT = process.env.PORT || 5000;
 app.listen(PORT, function(){
    console.log(`Server is running on port ${PORT}`);
 })
