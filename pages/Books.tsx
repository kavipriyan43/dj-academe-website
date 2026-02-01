
import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Book as BookType } from '../types';

const MOCK_BOOKS: BookType[] = [
  {
    id: '1',
    title: 'Advanced Methodology in Social Science',
    author: 'Prof. Richard Feynman',
    description: 'A comprehensive guide to qualitative and quantitative research techniques for the modern academic.',
    isbn: '978-3-16-148410-0',
    category: 'Methodology',
    coverImage: 'https://picsum.photos/400/600?book1'
  },
  {
    id: '2',
    title: 'Intellectual Property in the Global South',
    author: 'Dr. Maria Garcia',
    description: 'Exploring the unique challenges of copyright and patent law in emerging economies and developing nations.',
    isbn: '978-1-23-456789-7',
    category: 'IP Law',
    coverImage: 'https://picsum.photos/400/600?book2'
  },
  {
    id: '3',
    title: 'The Ethics of Biotechnology',
    author: 'Dr. James Watson',
    description: 'Critical perspectives on the moral implications of genetic engineering and bio-informatic research.',
    isbn: '978-0-12-345678-9',
    category: 'Science & Ethics',
    coverImage: 'https://picsum.photos/400/600?book3'
  },
  {
    id: '4',
    title: 'Digital Humanities: A 21st Century Reader',
    author: 'Elena Vance',
    description: 'How technology is reshaping the way we study literature, history, and the arts in the digital age.',
    isbn: '978-5-43-210987-6',
    category: 'Humanities',
    coverImage: 'https://picsum.photos/400/600?book4'
  }
];

const Books: React.FC = () => {
  return (
    <div className="py-16 bg-[#FDFCF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Scholarly Book Catalog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore our collection of high-impact monographs and textbooks published by DJ Academe.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_BOOKS.map((book) => (
            <div key={book.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
              <div className="relative h-[400px]">
                <img 
                  src={book.coverImage} 
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-logo-red text-white text-[10px] font-bold px-2 py-1 rounded">
                  {book.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
                <p className="text-sm text-gray-500 mb-4 font-medium italic">By {book.author}</p>
                <p className="text-xs text-gray-600 line-clamp-3 mb-6 leading-relaxed">
                  {book.description}
                </p>
                
                <div className="flex flex-col space-y-2">
                  <button className="w-full bg-black text-white text-xs font-bold py-3 rounded flex items-center justify-center space-x-2 hover:bg-zinc-800 transition-colors">
                    <ShoppingCart size={14} />
                    <span>PURCHASE BOOK</span>
                  </button>
                  <button className="w-full bg-gray-100 text-gray-700 text-xs font-bold py-3 rounded flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors">
                    <Eye size={14} />
                    <span>PREVIEW CONTENT</span>
                  </button>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-50 text-center">
                  <span className="text-[10px] text-gray-400 font-mono tracking-tighter uppercase">ISBN: {book.isbn}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Books;
