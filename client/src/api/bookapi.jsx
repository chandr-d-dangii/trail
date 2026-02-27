import axios from 'axios';

const BASE_URL = "http://localhost:3000/books";
const API_URL = `${BASE_URL}/addbook`;
const GET_API = `${BASE_URL}/getAllbook`;
const DELETE_API = `${BASE_URL}/deletebook`; // Assuming this is your endpoint
const Update_api =`${BASE_URL}/updatebook`;

// 1. Create Book
export const createbook = async (bookData) => {
    try {
        // Added 'await' here so you return the actual data, not a pending promise
        const response = await axios.post(API_URL, bookData);
        return response.data;
    } catch (error) {
        console.error("Error creating book:", error);
        throw error;
    }
};

// 2. Get All Books (or Get by ID)
export const getAllbooks = async () => {
    try {
        const response = await axios.get(GET_API);
        return response.data;
    } catch (error) {
        console.error("Error fetching books:", error);
        throw error;
    }
};

// 3. Delete Book
// NOTE: 'delete' is a reserved keyword in JS, so we use 'deleteBook'
export const deleteBook = async (id,bookdata) => {
    try {
        const response = await axios.delete(`${DELETE_API}/${id}`,bookdata);
        return response.data;
    } catch (error) {
        console.error("Error deleting book:", error);
        throw error;
    }
};

//4. update book 

export const update_book = async (id, bookData) => {
  try {
    const res = await axios.put(`${Update_api}/${id}`, bookData);
    return res.data;
  } catch (err) {
    console.log("Error Updating book", err);
    throw err;
  }
};
