
import React from 'react';
import { HelpCircle, FileText, CheckCircle, Info } from 'lucide-react';

const Information: React.FC = () => {
  return (
    <div className="bg-gray-50 py-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4 text-center">Information for Authors</h1>
          <p className="text-gray-600 text-center mb-16">Everything you need to know before submitting your manuscript or book proposal.</p>

          <div className="space-y-12">
            <div className="flex space-x-6">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600 flex-shrink-0 h-fit"><FileText size={28} /></div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Manuscript Guidelines</h3>
                <p className="text-gray-600 leading-relaxed text-sm mb-4">
                  Authors are requested to submit their articles in English. The manuscript should be in MS Word format, 12pt Times New Roman, double-spaced. Please include an abstract of 250 words and 5-8 keywords.
                </p>
                <button className="text-logo-red font-bold text-xs uppercase tracking-widest border border-logo-red px-4 py-2 rounded hover:bg-logo-red hover:text-white transition-colors">
                  DOWNLOAD TEMPLATE
                </button>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="bg-green-50 p-4 rounded-xl text-green-600 flex-shrink-0 h-fit"><CheckCircle size={28} /></div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Ethics Policy</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  DJ Academe maintains a zero-tolerance policy towards plagiarism. All submitted work is checked via Turnitin. Authors must declare any conflicts of interest and ensure all research involving human subjects has institutional ethics board approval.
                </p>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="bg-amber-50 p-4 rounded-xl text-amber-600 flex-shrink-0 h-fit"><Info size={28} /></div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">IPR Services</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  We provide specialized services for registering patents and copyrights. If your research involves a novel invention, please contact our IPR department before public disclosure to ensure legal protection is secured.
                </p>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="bg-purple-50 p-4 rounded-xl text-purple-600 flex-shrink-0 h-fit"><HelpCircle size={28} /></div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Peer Review Process</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  1. Initial screening (Editorial Board) <br />
                  2. Double-blind review (2 independent experts) <br />
                  3. Authors respond to revisions <br />
                  4. Final editorial decision <br />
                  Estimated time to publication: 8-12 weeks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Information;
