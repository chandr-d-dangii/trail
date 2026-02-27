import { useEffect, useState } from 'react';
import { getAllbooks} from '../../api/bookapi';
import {
  StarIcon,
  HeartIcon,
  ShoppingCartIcon,
  MagnifyingGlassIcon,
  TrashIcon,
  PencilSquareIcon,
  SparklesIcon,
} from '@heroicons/react/24/solid';

export default function Home2() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await getAllbooks();
      setBooks(res.data);
      setFilteredBooks(res.data);
    } catch (err) {
      console.error('Failed to fetch books', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Search and filter books
  useEffect(() => {
    let results = books;

    if (searchTerm) {
      results = results.filter(
        (book) =>
          book.bookname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.bookauthor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.booktitle?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort books
    switch (sortBy) {
      case 'price-low':
        results.sort((a, b) => parseFloat(a.bookprice) - parseFloat(b.bookprice));
        break;
      case 'price-high':
        results.sort((a, b) => parseFloat(b.bookprice) - parseFloat(a.bookprice));
        break;
      case 'name':
        results.sort((a, b) => a.bookname.localeCompare(b.bookname));
        break;
      case 'newest':
      default:
        results.sort((a, b) => new Date(b.publishdate) - new Date(a.publishdate));
        break;
    }

    setFilteredBooks(results);
  }, [searchTerm, sortBy, books]);

  

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl bottom-20 right-20 animate-pulse animation-delay-2000"></div>
      </div>

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes cardHover {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        .animate-slide-up {
          animation: slideInUp 0.6s ease-out;
        }

        .animate-slide-left {
          animation: slideInLeft 0.6s ease-out;
        }

        .book-card {
          animation: slideInUp 0.6s ease-out;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .book-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(168, 85, 247, 0.4);
        }

        .book-image {
          transition: transform 0.3s ease;
        }

        .book-card:hover .book-image {
          transform: scale(1.1);
        }

        .search-input {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .search-input:focus {
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 20px rgba(168, 85, 247, 0.3);
        }

        .sort-btn {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .sort-btn:hover,
        .sort-btn.active {
          background: rgba(168, 85, 247, 0.3);
          border-color: rgba(168, 85, 247, 0.5);
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .shimmer-loading {
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.1),
            rgba(255, 255, 255, 0.2),
            rgba(255, 255, 255, 0.1)
          );
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
      `}</style>

      <div className="relative z-10">
        {/* Header */}
        <div className="px-4 sm:px-6 lg:px-8 pt-10 pb-8 animate-slide-up">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <SparklesIcon className="w-8 h-8 text-purple-400" />
              <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Book Store
              </h1>
            </div>
            <p className="text-purple-200 text-lg">Discover your next favorite book</p>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="px-4 sm:px-6 lg:px-8 pb-8 animate-slide-left">
          <div className="max-w-7xl mx-auto">
            {/* Search Bar */}
            <div className="mb-6 relative">
              <MagnifyingGlassIcon className="absolute left-4 top-3.5 w-5 h-5 text-purple-300" />
              <input
                type="text"
                placeholder="Search by book name, author, or title..."
                className="search-input w-full pl-12 pr-4 py-3 rounded-lg text-white placeholder-purple-300 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Sort Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'newest', label: '🆕 Newest' },
                { value: 'name', label: '📖 By Name' },
                { value: 'price-low', label: '💰 Price: Low to High' },
                { value: 'price-high', label: '💎 Price: High to Low' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={`sort-btn px-4 py-2 rounded-lg border transition ${
                    sortBy === option.value
                      ? 'border-purple-500 text-purple-300'
                      : 'border-purple-500/30 text-purple-200 hover:text-purple-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-7xl mx-auto">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="shimmer-loading rounded-lg h-80"></div>
                ))}
              </div>
            ) : filteredBooks.length > 0 ? (
              <>
                <p className="text-purple-300 mb-6 text-sm">
                  Showing {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredBooks.map((book, index) => (
                    <div
                      key={book._id}
                      className="book-card relative group cursor-pointer"
                      style={{ animationDelay: `${index * 0.1}s` }}
                      onClick={() => setSelectedBook(book)}
                    >
                      {/* Card Background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg blur group-hover:blur-md transition"></div>

                      {/* Card Content */}
                      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/30 rounded-lg p-4 h-full flex flex-col overflow-hidden">
                        {/* Favorite Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(book._id);
                          }}
                          className="absolute top-3 right-3 z-20 p-2 bg-white/10 backdrop-blur rounded-full hover:bg-red-500/30 transition"
                        >
                          <HeartIcon
                            className={`w-5 h-5 transition ${
                              favorites.includes(book._id)
                                ? 'fill-red-500 text-red-500'
                                : 'text-white/50'
                            }`}
                          />
                        </button>

                        {/* Book Image Placeholder */}
                        <div className="book-image bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg h-40 mb-4 flex items-center justify-center overflow-hidden">
                          <div className="text-5xl">📚</div>
                        </div>

                        {/* Book Info */}
                        <h3 className="text-lg font-bold text-white truncate mb-1">
                          {book.bookname}
                        </h3>
                        <p className="text-sm text-purple-300 mb-2 truncate">
                          {book.bookauthor}
                        </p>

                        {/* Title */}
                        <p className="text-xs text-purple-200/70 mb-3 line-clamp-2">
                          {book.booktitle}
                        </p>

                        {/* Rating and Reviews */}
                        <div className="flex items-center gap-1 mb-3">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon
                              key={i}
                              className={`w-4 h-4 ${
                                i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-500'
                              }`}
                            />
                          ))}
                          <span className="text-xs text-gray-400 ml-1">(24 reviews)</span>
                        </div>

                        {/* Price */}
                        <div className="mt-auto">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                              ₹{book.bookprice}
                            </span>
                            <span className="text-xs bg-green-500/30 text-green-300 px-2 py-1 rounded">
                              in stock
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2">
                              <ShoppingCartIcon className="w-4 h-4" />
                              <span className="text-sm">Add to Cart</span>
                            </button>
                          
                             
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-purple-300 text-lg mb-2">No books found</p>
                <p className="text-purple-400 text-sm">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>

        {/* Details Modal */}
        {selectedBook && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
            onClick={() => setSelectedBook(null)}
          >
            <div
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/30 rounded-lg p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">{selectedBook.bookname}</h2>
                <button
                  onClick={() => setSelectedBook(null)}
                  className="text-purple-300 hover:text-white transition"
                >
                  ✕
                </button>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg h-32 flex items-center justify-center text-4xl mb-4">
                📚
              </div>

              <div className="space-y-3 text-white mb-6">
                <p>
                  <span className="text-purple-300 font-semibold">Author:</span> {selectedBook.bookauthor}
                </p>
                <p>
                  <span className="text-purple-300 font-semibold">Title:</span> {selectedBook.booktitle}
                </p>
                <p>
                  <span className="text-purple-300 font-semibold">Price:</span> ₹
                  {selectedBook.bookprice}
                </p>
                <p>
                  <span className="text-purple-300 font-semibold">Published:</span>{' '}
                  {new Date(selectedBook.publishdate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 rounded-lg font-semibold transition">
                  Add to Cart
                </button>
                <button
                  onClick={() => setSelectedBook(null)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
