const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema
({
    bookname: {
        type: String,
        required: true
    },
    booktitle:{
        type: String,
        required: true
    },
    bookprice:{
        type: Number,
        required: true  
    },
    bookauthor:{
        type: String,
        required: true
    },
    publishdate:{
        type: Date,
        required: true
    }

},
{ timestamps: true }
)
const Book=mongoose.model('book',bookSchema);
module.exports=Book;