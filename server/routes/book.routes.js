const express = require('express');
const Book = require("../model/book.model");
const {HandleBook, getAllbooks, getbyid, deleteBookbyId,updateById} =require('../controller/book.controler');

const router = express.Router();



router.post("/",async (req, res) => {
    try {
        const book = await Book.create();
        res.json(book);
    }
    catch (err) {
        res.status(500).json({message: "Error occurred", error: err.message }) }
})  
        
router.post('/addbook',HandleBook);

router.get('/getAllbook',getAllbooks);

router.get("/getbookbyid/:id",getbyid);

router.delete('/deletebook/:id',deleteBookbyId);

router.put('/updatebook/:id',updateById);

module.exports=router;
