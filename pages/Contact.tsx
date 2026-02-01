import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Phone,
  MapPin,
  Globe,
  Clock
} from 'lucide-react';

const Contact: React.FC = () => {
  // ----------------------------
  // WhatsApp Form State
  // ----------------------------
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // ----------------------------
  // Send Form to WhatsApp
  // ----------------------------
  const sendWhatsAppForm = () => {
    if (!name || !email || !message) {
      alert('Please fill all fields');
      return;
    }

    // ✅ YOUR VERIFIED WHATSAPP NUMBER
    const phoneNumber = '916369498347';

    const text = `DJ Academe – Contact Request

Name: ${name}
Email: ${email}
Message: ${message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(whatsappURL, '_blank');
  };

  return (
    <div className="bg-[#FDFCF0] min-h-screen">
      {/* Hero Header */}
      <div className="bg-zinc-900 py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          Connect with Our Experts
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have questions about publication, IPR, or academic partnerships? We are
          here to help you navigate the scholarly world.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Direct Channels */}
          <div className="lg:col-span-1 space-y-6">
            {/* WhatsApp Card */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                <MessageCircle size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">WhatsApp Support</h3>
              <p className="text-sm text-gray-500 mb-6">
                Real-time assistance for urgent queries and submission status
                updates.
              </p>
              <a
                href="https://wa.me/916369498347"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
              >
                <MessageCircle size={18} />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-100 text-logo-red rounded-full flex items-center justify-center mb-6">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Email Inquiry</h3>
              <p className="text-sm text-gray-500 mb-6">
                Send us detailed proposals, partnership requests, or technical
                concerns.
              </p>
              <a
                href="mailto:editor@djacademe.org"
                className="w-full bg-logo-red text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Mail size={18} />
                <span>SEND AN EMAIL</span>
              </a>
            </div>
          </div>

          {/* Contact Form & Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* WhatsApp Form */}
            <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                  onClick={sendWhatsAppForm}
                  className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition flex items-center justify-center space-x-2"
                >
                  <MessageCircle size={18} />
                  <span>Send via WhatsApp</span>
                </button>

                <p className="text-sm text-gray-500 text-center">
                  📎 You may attach your manuscript (PDF/DOCX) directly in
                  WhatsApp after sending.
                </p>
              </div>
            </div>

            {/* Official Contact Points */}
            <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold mb-8">
                Official Contact Points
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* (unchanged content below) */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
