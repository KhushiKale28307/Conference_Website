import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';

const SubmitPaper: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    keywords: '',
    subjectArea: '',
    authorName: '',
    authorEmail: '',
    authorAffiliation: '',
    coAuthors: '',
    file: null as File | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.file) {
      alert('Please upload a file before submitting.');
      return;
    }

    const data = new FormData();
    data.append('title', formData.title);
    data.append('abstract', formData.abstract);
    data.append('keywords', formData.keywords);
    data.append('subjectArea', formData.subjectArea);
    data.append('authorName', formData.authorName);
    data.append('authorEmail', formData.authorEmail);
    data.append('authorAffiliation', formData.authorAffiliation);
    data.append('coAuthors', formData.coAuthors);
    data.append('paper', formData.file, formData.file.name);

    try {
      const res = await fetch('http://localhost:4000/api/submit-paper', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (res.ok) {
        alert(result.message || '✅ Paper submitted successfully!');
        navigate('/thank-you');
      } else {
        alert(result.message || '❌ Something went wrong!');
      }
    } catch (error) {
      console.error(error);
      alert('⚠ Failed to submit paper. Please try again later.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData({ ...formData, file });
  };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Submit Your Paper
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Share your research and insights with the global tech community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Author Name */}
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700/50">
            <label className="block text-sm font-medium mb-2">Author Name *</label>
            <input
              type="text"
              required
              value={formData.authorName}
              onChange={(e) =>
                setFormData({ ...formData, authorName: e.target.value })
              }
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter your full name"
            />
          </div>

          {/* Author Email */}
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700/50">
            <label className="block text-sm font-medium mb-2">Author Email *</label>
            <input
              type="email"
              required
              value={formData.authorEmail}
              onChange={(e) =>
                setFormData({ ...formData, authorEmail: e.target.value })
              }
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter your email address"
            />
          </div>

          {/* Paper Title */}
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700/50">
            <label className="block text-sm font-medium mb-2">Paper Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter the title of your paper"
            />
          </div>

          {/* File Upload */}
          <div className="bg-slate-800/50 rounded-xl p-8 border border-slate-700/50">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
              <Upload className="w-6 h-6 text-green-400" />
              <span>Upload Paper</span>
            </h2>

            <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-slate-500 transition-colors">
              <input
                type="file"
                id="paper-upload"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="paper-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">
                  {formData.file ? formData.file.name : 'Upload your paper'}
                </p>
                <p className="text-slate-400 text-sm">PDF, DOC, or DOCX files (Max 10MB)</p>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Submit Paper for Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitPaper;
