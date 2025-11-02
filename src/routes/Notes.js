const express = require("express");
const router = express.Router();
const Note = require("../model/note");

router.post("/list", async function (req, res) {
    var notes = await Note.find({ userid: req.body.userid });
    res.json(notes);
});
router.post("/add", async function (req, res) {

    // await Note.deleteOne({id: req.body.id});

    const newnote = new Note({
        id: req.body.id,
        userid: req.body.userid,
        title: req.body.title,
        content: req.body.content
    });
    await newnote.save();
    const response = {
        message: "Note added successfully"
    }

    res.json(req.body);
});
router.put("/update/:id", async function (req, res) {
    await Note.updateOne({ id: req.params.id }, {
        $set: {

            title: req.body.title,
            content: req.body.content
        }
    });
    const response = {
        message: "Note updated successfully"
    }
    res.json(response);
});
// app.delete("/notes/delete/:id"), async function(req, res){
//     await Note.deleteOne({_id: req.params.id});
//     const response = {
//         message: "Note deleted successfully"
//     }
//     res.json(response);
// }
router.delete("/delete", async function (req, res) {
    await Note.deleteOne({ id: req.body.id });

    const response = {
        message: "Note deleted successfully"
    };

    res.json(response);
});

module.exports = router;