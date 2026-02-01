
import React, { useState } from 'react';
import { Search, Sparkles, Loader2, ExternalLink, Calendar, User } from 'lucide-react';
import { Article } from '../types';
import { summarizeAbstract } from '../services/geminiService';

const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Impact of Artificial Intelligence on Intellectual Property Law: A Comparative Study',
    authors: ['Dr. Sarah J. Mitchell', 'Prof. Alan Turing Jr.'],
    abstract: 'This research explores how generative AI models are challenging existing copyright frameworks across the EU and the US. It analyzes landmark cases involving AI-generated art and proposes a new regulatory framework that balances innovation with author rights. The study suggests that "originality" needs redefinition in the age of algorithmic creation.',
    date: '2024-10-15',
    doi: '10.5555/djacademe.2024.012',
    keywords: ['AI', 'Copyright', 'IP Law', 'Technology'],
    journal: 'International Journal of Digital Jurisprudence',
    category: 'Law'
  },
  {
    id: '2',
    title: 'Sustainable Urban Planning in Developing Economies: Challenges and Opportunities',
    authors: ['Dr. Rajesh Kumar', 'Elena Petrov'],
    abstract: 'Rapid urbanization in Global South cities has led to infrastructure strain and environmental degradation. This paper examines sustainable models of urban growth in Mumbai and Sao Paulo, highlighting how community-led initiatives can complement state-level planning. Using geospatial data, the authors demonstrate that green corridors can reduce local temperatures by up to 3 degrees Celsius.',
    date: '2024-11-02',
    doi: '10.5555/djacademe.2024.088',
    keywords: ['Sustainability', 'Urbanization', 'Environment'],
    journal: 'Journal of Sustainable Development',
    category: 'Environment'
  },
  {
    id: '3',
    title: 'Quantum Computing and the Future of Cryptography: Preparing for the Post-Quantum Era',
    authors: ['Michael Chen', 'Sarah Zhang'],
    abstract: 'With the inevitable rise of quantum computing, classical RSA and Elliptic Curve cryptography face existential threats. This article provides a comprehensive overview of lattice-based and code-based cryptographic schemes currently under consideration by NIST. It argues that organizations must begin transition strategies now to avoid a "Harvest Now, Decrypt Later" catastrophe.',
    date: '2024-11-20',
    doi: '10.5555/djacademe.2024.114',
    keywords: ['Quantum Computing', 'Cryptography', 'Security'],
    journal: 'Advances in Computer Science',
    category: 'Technology'
  }
];

const Articles: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());

  const handleSummarize = async (id: string, abstract: string) => {
    if (summaries[id]) return;
    
    setLoadingIds(prev => new Set(prev).add(id));
    const summary = await summarizeAbstract(abstract);
    setSummaries(prev => ({ ...prev, [id]: summary }));
    setLoadingIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const filteredArticles = MOCK_ARTICLES.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Latest Research Articles</h1>
          <p className="text-gray-600 mb-8">Access peer-reviewed studies and scholarly articles published through DJ Academe.</p>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by title, keywords or authors..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-6">
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-red-50 text-logo-red text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {article.category}
                </span>
                <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full">
                  {article.journal}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-snug hover:text-red-600 cursor-pointer transition-colors">
                {article.title}
              </h3>
              
              <div className="flex flex-wrap items-center text-sm text-gray-500 gap-6 mb-6">
                <div className="flex items-center">
                  <User size={16} className="mr-2" />
                  {article.authors.join(', ')}
                </div>
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2" />
                  {new Date(article.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
                <div className="text-xs font-mono text-gray-400">
                  DOI: {article.doi}
                </div>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 mb-6 italic border-l-4 border-gray-100 pl-4">
                {article.abstract}
              </div>

              {summaries[article.id] && (
                <div className="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-100 flex items-start animate-fade-in">
                  <Sparkles className="text-amber-500 mr-3 flex-shrink-0 mt-1" size={18} />
                  <div>
                    <span className="text-xs font-bold text-amber-700 uppercase tracking-tighter block mb-1">AI Research Insight:</span>
                    <p className="text-amber-900 text-sm font-medium">{summaries[article.id]}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                <div className="flex flex-wrap gap-2">
                  {article.keywords.map(kw => (
                    <span key={kw} className="text-[10px] text-gray-400 font-bold uppercase tracking-widest border border-gray-200 px-2 py-0.5 rounded">
                      #{kw}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleSummarize(article.id, article.abstract)}
                    disabled={loadingIds.has(article.id) || !!summaries[article.id]}
                    className={`flex items-center space-x-2 text-sm font-bold px-4 py-2 rounded-lg transition-all ${
                      summaries[article.id] 
                      ? 'bg-gray-100 text-gray-400' 
                      : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    }`}
                  >
                    {loadingIds.has(article.id) ? (
                      <Loader2 className="animate-spin" size={16} />
                    ) : (
                      <Sparkles size={16} />
                    )}
                    <span>{summaries[article.id] ? 'AI Insight Ready' : 'Summarize via AI'}</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-logo-red text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                    <ExternalLink size={16} />
                    <span>FULL PDF</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;
