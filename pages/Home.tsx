
import React from 'react';
import { ArrowRight, Book, Users, Award, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&academic" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <div className="max-w-3xl">
            <h2 className="text-logo-red font-bold tracking-widest text-sm mb-4 uppercase">International Publisher</h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Shaping the Future of <br />
              <span className="text-logo-red">Academic Excellence</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
              Global reach for research, publications, and Intellectual Property Rights. We bridge the gap between innovation and documentation.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/journal" className="bg-logo-red hover:bg-red-700 text-white px-8 py-4 rounded font-bold transition-all text-center flex items-center justify-center">
                EXPLORE JOURNALS <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/submit" className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded font-bold transition-all text-center">
                SUBMIT WORK
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">1,200+</div>
              <div className="text-gray-500 font-medium">Published Articles</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">450+</div>
              <div className="text-gray-500 font-medium">Academic Books</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">50k+</div>
              <div className="text-gray-500 font-medium">Monthly Readers</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">85+</div>
              <div className="text-gray-500 font-medium">Countries Reached</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#FDFCF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Comprehensive Academic Services</h2>
            <div className="w-20 h-1 bg-logo-red mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
              <div className="bg-red-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-logo-red group-hover:bg-logo-red group-hover:text-white transition-colors">
                <FileText size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Research Publication</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Expert peer-review processes and rapid publication for high-impact research papers across various disciplines.
              </p>
              <Link to="/journal" className="text-logo-red font-bold flex items-center hover:underline">
                Read More <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
              <div className="bg-red-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-logo-red group-hover:bg-logo-red group-hover:text-white transition-colors">
                <Book size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Book Publishing</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Specialized support for academic monographs, textbooks, and edited collections with global distribution.
              </p>
              <Link to="/books" className="text-logo-red font-bold flex items-center hover:underline">
                View Catalog <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
              <div className="bg-red-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-logo-red group-hover:bg-logo-red group-hover:text-white transition-colors">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">IPR & Copyright</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Dedicated assistance in Intellectual Property Rights registration and protection for scholars and institutions.
              </p>
              <Link to="/contact" className="text-logo-red font-bold flex items-center hover:underline">
                Get Support <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-logo-red text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
          <div className="mb-10 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Publish Your Research?</h2>
            <p className="text-lg text-white/80 max-w-2xl">
              Join thousands of scholars who have successfully published their work with DJ Academe. Our submission process is seamless and professional.
            </p>
          </div>
          <Link to="/submit" className="bg-black text-white px-10 py-4 rounded font-bold hover:bg-zinc-800 transition-colors shadow-2xl">
            GET STARTED NOW
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
