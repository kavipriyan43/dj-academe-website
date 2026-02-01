
import React from 'react';
import { BookOpen, Shield, Globe, Award } from 'lucide-react';

const Journal: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-20 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">International Journal of DJ Academe</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">A peer-reviewed, open-access scholarly journal covering Science, Technology, Humanities, and Law.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <span className="bg-logo-red px-6 py-2 rounded-full font-bold text-sm">ISSN: 2345-6789 (Online)</span>
            <span className="bg-zinc-800 px-6 py-2 rounded-full font-bold text-sm">Indexed in Scopus & DOAJ</span>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all">
              <BookOpen className="text-logo-red mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Open Access</h3>
              <p className="text-gray-600 text-sm">Freely available for readers worldwide immediately upon publication.</p>
            </div>
            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all">
              <Shield className="text-logo-red mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Double-Blind Review</h3>
              <p className="text-gray-600 text-sm">Rigorous evaluation by international experts to ensure academic integrity.</p>
            </div>
            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all">
              <Globe className="text-logo-red mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Global Indexing</h3>
              <p className="text-gray-600 text-sm">Widely indexed in major academic databases for maximum visibility.</p>
            </div>
            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all">
              <Award className="text-logo-red mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Impact Factor</h3>
              <p className="text-gray-600 text-sm">Currently maintaining an impressive scholarly impact factor of 4.2.</p>
            </div>
          </div>

          <div className="mt-24">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-10 text-center">Current Issues</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
                <div className="w-1/3 bg-zinc-800 flex flex-col items-center justify-center p-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-logo-red mb-2">Issue 24</span>
                  <span className="text-3xl font-bold">2024</span>
                  <span className="text-sm font-medium mt-1">VOLUME 12</span>
                </div>
                <div className="p-8 flex-grow">
                  <h4 className="text-xl font-bold mb-2">Digital Transformation in Education</h4>
                  <p className="text-gray-500 text-sm mb-6">Featuring 12 peer-reviewed articles on the integration of AI in classroom settings and remote learning efficacy.</p>
                  <button className="text-logo-red font-bold text-sm flex items-center hover:underline">
                    VIEW ARTICLES &rarr;
                  </button>
                </div>
              </div>
              
              <div className="flex bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
                <div className="w-1/3 bg-zinc-800 flex flex-col items-center justify-center p-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-logo-red mb-2">Issue 23</span>
                  <span className="text-3xl font-bold">2023</span>
                  <span className="text-sm font-medium mt-1">VOLUME 11</span>
                </div>
                <div className="p-8 flex-grow">
                  <h4 className="text-xl font-bold mb-2">Sustainable Energy & Legal Frameworks</h4>
                  <p className="text-gray-500 text-sm mb-6">Special issue dedicated to the intersection of environmental law and renewable energy innovation.</p>
                  <button className="text-logo-red font-bold text-sm flex items-center hover:underline">
                    VIEW ARTICLES &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journal;
