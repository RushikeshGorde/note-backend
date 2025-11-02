// steps 
// 1 define schema-> Note: id, userid, title, content, dateaddes
// 2 create model using mongoose.model

const mongoose = require('mongoose');
const { type } = require('os');
const { title } = require('process');

const notesSchema = mongoose.Schema({
    id: {
        type: String,
        unique: true,
        required: true
    },
    userid: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
    },
    dateadded: {
        type: Date,
        default: Date.now
    }
});

module.exports= mongoose.model("Note",notesSchema);
