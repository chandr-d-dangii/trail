// import React, { useState } from 'react'
// import { XMarkIcon } from '@heroicons/react/24/solid'
// // import { book } from '../../../server/model/book.model'
// import { addBook } from '../api/books'
// export default function BookForm() {


//   const [formData, setFormData] = useState({
//     bookName: '',
//     title: '',
//     author: '',
//     price: '',
//     category: '',
//     publishDate: '',
//     isbn: '',
//     pages: '',
//     language: '',
//     publisher: '',
//     description: '',
//   })

//   const [books, setBooks] = useState([])
//   const [isSubmitted, setIsSubmitted] = useState(false)
//   const [editingId, setEditingId] = useState(null)

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }))
//   }

// const handleBook=async(e)=>{
//   e.preventDefault();
//   try {
//     const res = await addBook(formData);
//     console.log('Book added successfully:', res.data);
//     // setBooks([...books, { ...formData, id: Date.now() }]);
//     setFormData({
//       bookName: '',
//       booktitle: '',
//       bookauthor: '',
//       bookprice: '',
//       // category: '',
//       publishDate: '',
//       // isbn: '',
//       // pages: '',
//       // language: '',
//       // publisher: '',
//       // description: '',
//     })
//   } catch (error) {
//     console.error('Error adding book:', error);
//   }
// }

//   // const handleSubmit = (e) => {
//   //   e.preventDefault()
//   //   if (editingId) {
//   //     setBooks(books.map(book => book.id === editingId ? { ...formData, id: editingId } : book))
//   //     setEditingId(null)
//   //   } else {
//   //     setBooks([...books, { ...formData, id: Date.now() }])
//   //   }
//   //   setFormData({
//   //     bookName: '',
//   //     title: '',
//   //     author: '',
//   //     price: '',
//   //     category: '',
//   //     publishDate: '',
//   //     isbn: '',
//   //     pages: '',
//   //     language: '',
//   //     publisher: '',
//   //     description: '',
//   //   })
//     // setIsSubmitted(true)
//     // setTimeout(() => setIsSubmitted(false), 3000)
//   // }

//   const handleEdit = (book) => {
//     setFormData(book)
//     setEditingId(book.id)
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   const handleDelete = (id) => {
//     setBooks(books.filter(book => book.id !== id))
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4 sm:px-6 lg:px-8">
//       <style>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes slideInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes pulse-border {
//           0%, 100% {
//             border-color: rgba(59, 130, 246, 0.5);
//           }
//           50% {
//             border-color: rgba(59, 130, 246, 1);
//           }
//         }

//         @keyframes shimmerGold {
//           0% {
//             background-position: -1000px 0;
//           }
//           100% {
//             background-position: 1000px 0;
//           }
//         }

//         .form-container {
//           animation: fadeIn 0.6s ease;
//         }

//         .form-input {
//           transition: all 0.3s ease;
//           background-color: rgba(30, 41, 59, 0.8);
//           border: 2px solid rgba(59, 130, 246, 0.3);
//         }

//         .form-input:focus {
//           background-color: rgba(30, 41, 59, 1);
//           border-color: #3b82f6;
//           box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
//           transform: translateY(-2px);
//         }

//         .submit-btn {
//           position: relative;
//           overflow: hidden;
//           transition: all 0.3s ease;
//           background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
//         }

//         .submit-btn:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
//         }

//         .submit-btn::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
//           transition: left 0.5s ease;
//         }

//         .submit-btn:hover::before {
//           left: 100%;
//         }

//         .success-message {
//           animation: slideInLeft 0.4s ease;
//           background: linear-gradient(135deg, #10b981 0%, #059669 100%);
//         }

//         .book-card {
//           animation: fadeIn 0.5s ease;
//           transition: all 0.3s ease;
//           background: linear-gradient(135deg, rgba(51, 65, 85, 0.6) 0%, rgba(30, 41, 59, 0.6) 100%);
//           border: 1px solid rgba(59, 130, 246, 0.2);
//         }

//         .book-card:hover {
//           transform: translateY(-5px);
//           border-color: rgba(59, 130, 246, 0.5);
//           box-shadow: 0 15px 40px rgba(59, 130, 246, 0.2);
//         }

//         .label-text {
//           background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           font-weight: 600;
//         }

//         .delete-btn {
//           transition: all 0.3s ease;
//           background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
//         }

//         .delete-btn:hover {
//           transform: scale(1.05);
//           box-shadow: 0 5px 15px rgba(239, 68, 68, 0.4);
//         }

//         .edit-btn {
//           transition: all 0.3s ease;
//           background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
//         }

//         .edit-btn:hover {
//           transform: scale(1.05);
//           box-shadow: 0 5px 15px rgba(245, 158, 11, 0.4);
//         }
//       `}</style>

//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
//             📚 Book Management System
//           </h1>
//           <p className="text-gray-400 text-lg">
//             Add, Edit, and Manage Your Enterprise's Book Collection
//           </p>
//           <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto mt-6 rounded-full"></div>
//         </div>

//         {/* Success Message */}
//         {isSubmitted && (
//           <div className="success-message mb-8 p-4 rounded-lg text-white text-center font-semibold shadow-lg">
//             ✅ {editingId ? 'Book Updated Successfully!' : 'Book Added Successfully!'}
//           </div>
//         )}

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Form Section */}
//           <div className="lg:col-span-1">
//             <div className="form-container bg-slate-800/50 rounded-xl p-8 backdrop-blur-md border border-slate-700 shadow-2xl">
//               <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
//                 📝 {editingId ? 'Edit Book Details' : 'Add Book Details'}
//               </h2>

//               <form onSubmit={handleSubmit} className="space-y-4">
//                 {/* Book Name */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Book Name</label>
//                   <input
//                     type="text"
//                     name="bookName"
//                     value={formData.bookName}
//                     onChange={handleChange}
//                     placeholder="Enter book name"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 {/* Title */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Title</label>
//                   <input
//                     type="text"
//                     name="title"
//                     value={formData.title}
//                     onChange={handleChange}
//                     placeholder="Enter book title"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 {/* Author */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Author</label>
//                   <input
//                     type="text"
//                     name="author"
//                     value={formData.author}
//                     onChange={handleChange}
//                     placeholder="Enter author name"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 {/* Price */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Price (₹)</label>
//                   <input
//                     type="number"
//                     name="price"
//                     value={formData.price}
//                     onChange={handleChange}
//                     placeholder="Enter price"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 {/* Category */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Category</label>
//                   <select
//                     name="category"
//                     value={formData.category}
//                     onChange={handleChange}
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                     required
//                   >
//                     <option value="">Select Category</option>
//                     <option value="Fiction">Fiction</option>
//                     <option value="Non-Fiction">Non-Fiction</option>
//                     <option value="Technology">Technology</option>
//                     <option value="Business">Business</option>
//                     <option value="Self-Help">Self-Help</option>
//                     <option value="Education">Education</option>
//                     <option value="Mystery">Mystery</option>
//                     <option value="Romance">Romance</option>
//                   </select>
//                 </div>

//                 {/* Publish Date */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Publish Date</label>
//                   <input
//                     type="date"
//                     name="publishDate"
//                     value={formData.publishDate}
//                     onChange={handleChange}
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 {/* ISBN */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">ISBN</label>
//                   <input
//                     type="text"
//                     name="isbn"
//                     value={formData.isbn}
//                     onChange={handleChange}
//                     placeholder="Enter ISBN"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                   />
//                 </div>

//                 {/* Pages */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Number of Pages</label>
//                   <input
//                     type="number"
//                     name="pages"
//                     value={formData.pages}
//                     onChange={handleChange}
//                     placeholder="Enter number of pages"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                   />
//                 </div>

//                 {/* Language */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Language</label>
//                   <select
//                     name="language"
//                     value={formData.language}
//                     onChange={handleChange}
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                   >
//                     <option value="">Select Language</option>
//                     <option value="English">English</option>
//                     <option value="Hindi">Hindi</option>
//                     <option value="Spanish">Spanish</option>
//                     <option value="French">French</option>
//                     <option value="Marathi">Marathi</option>
//                     <option value="Tamil">Tamil</option>
//                   </select>
//                 </div>

//                 {/* Publisher */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Publisher</label>
//                   <input
//                     type="text"
//                     name="publisher"
//                     value={formData.publisher}
//                     onChange={handleChange}
//                     placeholder="Enter publisher name"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none"
//                   />
//                 </div>

//                 {/* Description */}
//                 <div>
//                   <label className="label-text block text-sm mb-2">Description</label>
//                   <textarea
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     placeholder="Enter book description"
//                     rows="3"
//                     className="form-input w-full px-4 py-2.5 rounded-lg text-white placeholder-gray-500 focus:outline-none resize-none"
//                   ></textarea>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="submit-btn w-full text-white font-bold py-3 rounded-lg mt-6 shadow-lg"
//                 >
//                   {editingId ? '✏️ Update Book' : '➕ Add Book'}
//                 </button>

//                 {editingId && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setEditingId(null)
//                       setFormData({
//                         bookName: '',
//                         title: '',
//                         author: '',
//                         price: '',
//                         category: '',
//                         publishDate: '',
//                         isbn: '',
//                         pages: '',
//                         language: '',
//                         publisher: '',
//                         description: '',
//                       })
//                     }}
//                     className="w-full text-white font-bold py-3 rounded-lg mt-2 bg-gray-600 hover:bg-gray-700 transition-all duration-300"
//                   >
//                     ❌ Cancel Edit
//                   </button>
//                 )}
//               </form>
//             </div>
//           </div>

//           {/* Books List Section */}
//           <div className="lg:col-span-2">
//             <div className="form-container">
//               <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
//                 📚 Books Collection ({books.length})
//               </h2>

//               {books.length === 0 ? (
//                 <div className="text-center py-16 bg-slate-800/50 rounded-xl border border-slate-700 backdrop-blur-md">
//                   <p className="text-gray-400 text-lg">No books added yet. Start adding books to your collection!</p>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 gap-4 max-h-[800px] overflow-y-auto pr-4 custom-scrollbar">
//                   {books.map((book) => (
//                     <div key={book.id} className="book-card rounded-lg p-6 shadow-lg hover:shadow-2xl">
//                       <div className="flex justify-between items-start mb-4">
//                         <div className="flex-1">
//                           <h3 className="text-xl font-bold text-blue-400 mb-1">{book.bookName}</h3>
//                           <p className="text-sm text-gray-300 italic">{book.title}</p>
//                         </div>
//                         <div className="flex gap-2">
//                           <button
//                             onClick={() => handleEdit(book)}
//                             className="edit-btn text-white px-3 py-1 rounded-lg text-sm font-semibold"
//                           >
//                             ✏️ Edit
//                           </button>
//                           <button
//                             onClick={() => handleDelete(book.id)}
//                             className="delete-btn text-white px-3 py-1 rounded-lg text-sm font-semibold"
//                           >
//                             🗑️ Delete
//                           </button>
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
//                         <div>
//                           <span className="text-gray-400">👤 Author:</span>
//                           <p className="text-white font-semibold">{book.author}</p>
//                         </div>
//                         <div>
//                           <span className="text-gray-400">💰 Price:</span>
//                           <p className="text-green-400 font-semibold">₹{book.price}</p>
//                         </div>
//                         <div>
//                           <span className="text-gray-400">📂 Category:</span>
//                           <p className="text-white font-semibold">{book.category}</p>
//                         </div>
//                         <div>
//                           <span className="text-gray-400">📅 Published:</span>
//                           <p className="text-white font-semibold">{book.publishDate}</p>
//                         </div>
//                         {book.isbn && (
//                           <div>
//                             <span className="text-gray-400">📖 ISBN:</span>
//                             <p className="text-white font-semibold">{book.isbn}</p>
//                           </div>
//                         )}
//                         {book.pages && (
//                           <div>
//                             <span className="text-gray-400">📄 Pages:</span>
//                             <p className="text-white font-semibold">{book.pages}</p>
//                           </div>
//                         )}
//                         {book.language && (
//                           <div>
//                             <span className="text-gray-400">🌐 Language:</span>
//                             <p className="text-white font-semibold">{book.language}</p>
//                           </div>
//                         )}
//                         {book.publisher && (
//                           <div>
//                             <span className="text-gray-400">🏢 Publisher:</span>
//                             <p className="text-white font-semibold">{book.publisher}</p>
//                           </div>
//                         )}
//                       </div>

//                       {book.description && (
//                         <div className="bg-slate-900/50 p-3 rounded-lg mt-3">
//                           <span className="text-gray-400 text-sm">📝 Description:</span>
//                           <p className="text-gray-300 text-sm mt-1">{book.description}</p>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
