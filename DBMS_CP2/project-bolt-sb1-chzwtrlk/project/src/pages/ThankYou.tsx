import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Home, Mail, Calendar } from 'lucide-react';

const ThankYou: React.FC = () => {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-slate-800/50 rounded-2xl p-12 border border-slate-700/50">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Thank You!
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            We've received your submission successfully. Our team will review it and get back to you soon.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700/50">
              <Mail className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Confirmation Email</h3>
              <p className="text-slate-400 text-sm">Check your inbox for confirmation details</p>
            </div>
            
            <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700/50">
              <Calendar className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Response Time</h3>
              <p className="text-slate-400 text-sm">We'll respond within 24-48 hours</p>
            </div>
            
            <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700/50">
              <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Next Steps</h3>
              <p className="text-slate-400 text-sm">We'll guide you through the process</p>
            </div>
          </div>

          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            <div className="mt-8 p-6 bg-blue-900/30 rounded-lg border border-blue-700/30 max-w-xl mx-auto">
              <p className="text-slate-300 text-sm">
                Need immediate assistance? Contact us at{' '}
                <a href="mailto:info@techconf2025.com" className="text-blue-400 hover:underline">
                  info@techconf2025.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;