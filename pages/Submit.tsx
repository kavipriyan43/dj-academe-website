
import React, { useState } from 'react';
import { Upload, Send, FileCheck, CheckCircle2 } from 'lucide-react';

const Submit: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Manuscript',
    fullName: '',
    email: '',
    title: '',
    abstract: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send data to backend here
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="bg-white p-12 rounded-2xl shadow-xl border border-gray-100 text-center max-w-md w-full animate-fade-in">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Submission Received</h2>
          <p className="text-gray-600 mb-8">
            Thank you for submitting your work to DJ Academe. Our editorial team will review your submission and contact you via email within 3-5 business days.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-logo-red text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors"
          >
            SUBMIT ANOTHER
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-zinc-900 p-10 text-white text-center">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Scholarly Submission Portal</h1>
            <p className="text-gray-400">Please provide all required details and documentation for our editorial review.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Submission Type</label>
                <select 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-500 focus:outline-none bg-gray-50"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  required
                >
                  <option>Manuscript / Article</option>
                  <option>Academic Book</option>
                  <option>Research Abstract</option>
                  <option>IPR Case Study</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Primary Author Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Dr. John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-500 focus:outline-none"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Contact Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@university.edu"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-500 focus:outline-none"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Title of the Work</label>
                <input 
                  type="text" 
                  placeholder="Enter full title"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-500 focus:outline-none"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Abstract / Executive Summary</label>
              <textarea 
                rows={5}
                placeholder="Briefly describe your work (250-500 words)..."
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-500 focus:outline-none resize-none"
                value={formData.abstract}
                onChange={(e) => setFormData({...formData, abstract: e.target.value})}
                required
              />
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Upload Documents (PDF/DOCX)</label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center hover:border-red-300 transition-colors cursor-pointer bg-gray-50">
                <input type="file" className="hidden" id="file-upload" multiple />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-700 font-bold mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">Maximum file size: 50MB (PDF, DOCX only)</p>
                </label>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm">
              <FileCheck size={20} className="flex-shrink-0" />
              <p>By clicking submit, you confirm that this is your original work and has not been published elsewhere.</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-logo-red text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 hover:bg-red-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              <Send size={20} />
              <span>SUBMIT FOR REVIEW</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Submit;
