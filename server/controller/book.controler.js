const Book = require("../model/book.model")

const HandleBook = async (req, res) => {


    try {

        const { bookname, booktitle, bookauthor, bookprice, publishdate } = req.body;
        if (!bookname || !booktitle || !bookauthor || !bookprice || !publishdate)
        
            return res.status(400).json('All fields required')

        const book = await Book.create({
            bookname,
            booktitle,
            bookauthor,
            bookprice,
            publishdate
        })

        res.status(201).json({ message: "Book added sucessfully ", data: book})
    }
    catch (err) {
        res.status(500).json({
            message: "Error occurred",
            error: err.message
        });
    }
}
const getAllbooks = async (req, res) => {
    try {
        const book = await Book.find();

        res.status(200).json({
            message: "all book fetched !",
            data: book
        })


    }
    catch (err) {
        console.log("error fetching books ",err);
        return res.status(500).json({
            message: "Error occurred",
            error: err.message
        
        })
    }
}

const getbyid = async (req, res) => {

    try {
    const book = await Book.findById(req.params.id);
       
        if (!book) return res.status(404).json({
            message: "no record book found !",
             
        });

        res.status(200).json({
            message: "Book found",
            data: book
        })
    }
    catch (err) {
        req.status(500).json({
            message: "Error occurred",
            error: err.message
        })
    }
}

const deleteBookbyId = async (req, res) => {
    try {

        const deleteBook = await Book.findByIdAndDelete(req.params.id);
     
        if (!deleteBook) {
            return res.status(404).json({
                message: "Book not found"
            })

        }
        res.status(200).json({
            message: "Book deleted successfully !",
            
        })
    }
    catch (err) {
        res.status(500).json({
            message: "Error occurred",
            error: err.message
        })
    }
}

const updateById=async(req,res)=>{

    const {id}=req.params;

     const { bookname, booktitle, bookauthor, bookprice, publishdate } = req.body;
        if (!bookname || !booktitle || !bookauthor || !bookprice || !publishdate)
             return res.status(400).json('All fields required')
         
        const book=await Book.findByIdAndUpdate(id,{
            bookname,
            booktitle,
            bookauthor,
            bookprice,
            publishdate
        },{new:true});

    
    res.status(200).json({
        message:"Book updated !",
       data:book
    })

    
   
}
module.exports = { HandleBook, getAllbooks, getbyid, deleteBookbyId,updateById };

//controllers