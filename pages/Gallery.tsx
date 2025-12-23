
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const categories = ['All', 'Workshop', 'Campus', 'Graduation', 'Student Life'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_IMAGES[0] | null>(null);

  const filteredImages = activeCategory === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen py-16 animate-fadeIn">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">College Gallery</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A visual tour of our campus, specialized workshops, and the vibrant community that makes Almaz Boehm Polytechnic College unique.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-blue-900 text-white shadow-lg scale-105' 
                : 'bg-white text-blue-900 border border-blue-100 hover:border-blue-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image) => (
            <div 
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1">{image.category}</span>
                <h3 className="text-white font-bold text-lg">{image.title}</h3>
              </div>
              <div className="p-4 md:hidden">
                <span className="text-blue-600 text-[10px] font-bold uppercase block mb-1">{image.category}</span>
                <h3 className="text-gray-900 font-bold">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <i className="fa-regular fa-image text-5xl mb-4"></i>
            <p>No images found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white text-3xl hover:text-yellow-400 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          
          <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.title} 
              className="max-w-full max-h-[80vh] rounded-lg shadow-2xl object-contain"
            />
            <div className="mt-6 text-center text-white">
              <span className="inline-block bg-yellow-500 text-blue-950 px-3 py-1 rounded-full text-xs font-bold uppercase mb-2">
                {selectedImage.category}
              </span>
              <h2 className="text-2xl font-bold">{selectedImage.title}</h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
