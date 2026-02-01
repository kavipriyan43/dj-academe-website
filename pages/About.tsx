
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white pb-24">
      {/* Title Section */}
      <section className="py-24 bg-[#FDFCF0] border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-serif font-bold text-gray-900 mb-6">Our Mission for Global Knowledge</h1>
          <p className="text-xl text-gray-600 leading-relaxed italic">
            "Bridging the gap between groundbreaking research and global accessibility since 2012."
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                DJ Academe is a multi-disciplinary international academic platform. We specialize in the publication of high-quality research papers, scholarly journals, and academic books that push the boundaries of human knowledge.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Founded by a group of passionate educators and researchers, our platform has grown from a small regional initiative into a globally recognized hub for scholars from over 85 countries.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/600/500?academic-team" alt="Team" className="w-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
            <div className="text-center p-8 bg-gray-50 rounded-xl">
              <h3 className="text-4xl font-bold text-logo-red mb-4">Integrity</h3>
              <p className="text-gray-600 text-sm">We maintain the highest standards of peer-review and ethical publication practices.</p>
            </div>
            <div className="text-center p-8 bg-gray-50 rounded-xl">
              <h3 className="text-4xl font-bold text-logo-red mb-4">Innovation</h3>
              <p className="text-gray-600 text-sm">Utilizing AI and digital tools to enhance discoverability of research.</p>
            </div>
            <div className="text-center p-8 bg-gray-50 rounded-xl">
              <h3 className="text-4xl font-bold text-logo-red mb-4">Impact</h3>
              <p className="text-gray-600 text-sm">Ensuring every publication contributes meaningful value to its respective field.</p>
            </div>
          </div>

          <div className="bg-zinc-900 text-white p-12 rounded-3xl">
            <h2 className="text-3xl font-serif font-bold mb-10 text-center">Our Core Objectives</h2>
            <div className="space-y-6">
              {[
                "Establishing an international benchmark for peer-review excellence.",
                "Protecting Intellectual Property Rights through legal and formal documentation.",
                "Facilitating collaboration between global researchers and academic institutions.",
                "Promoting open-access publication models to democratize knowledge.",
                "Supporting young scholars with professional mentorship and publication paths."
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-logo-red flex items-center justify-center font-bold text-white flex-shrink-0 mt-1">{idx + 1}</div>
                  <p className="text-gray-300 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
