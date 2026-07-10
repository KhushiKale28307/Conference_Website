import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get in touch with us for any queries about the conference
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Column - Contact Details */}
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
                
                {/* Address */}
                <div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2 text-lg">Address</p>
                      <p className="text-gray-700 leading-relaxed">
                        Bibwewadi Campus<br />
                        666, Upper Indiranagar,<br />
                        Bibwewadi, Pune,<br />
                        Maharashtra - 411 037, India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2 text-lg">Email</p>
                      <a 
                        href="mailto:deepak.mane@vit.edu" 
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        deepak.mane@vit.edu
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2 text-lg">Phone</p>
                      <a 
                        href="tel:+912024376381" 
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        +91 20 2437 6381
                      </a>
                    </div>
                  </div>
                </div>

                {/* Conference Convenors */}
                <div className="pt-8 border-t border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Conference Convenors</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-gray-900">Dr. Convenor Name 1</p>
                      <a 
                        href="mailto:convenor1@vit.edu" 
                        className="text-blue-600 hover:text-blue-800 text-sm transition-colors"
                      >
                        convenor1@vit.edu
                      </a>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900">Dr. Convenor Name 2</p>
                      <a 
                        href="mailto:convenor2@vit.edu" 
                        className="text-blue-600 hover:text-blue-800 text-sm transition-colors"
                      >
                        convenor2@vit.edu
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Map */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Location</h2>
                <div className="rounded-lg overflow-hidden shadow-md border border-gray-200 h-[500px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.4425806634843!2d73.86553731490095!3d18.458654287607574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eae0a5d32fd1%3A0x5baee8e3b691d1ef!2sVishwakarma%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="VIT Pune Location"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;