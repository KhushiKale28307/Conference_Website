import React from 'react';
import { Info, CheckCircle, AlertCircle } from 'lucide-react';

const Tickets: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Registration Fees Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-10">
          <div className="bg-blue-500 text-white px-6 py-3">
            <h2 className="text-lg font-semibold flex items-center space-x-2">
              <Info className="w-5 h-5" />
              <span>Registration Details</span>
            </h2>
          </div>
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm text-gray-900 font-semibold border-r border-gray-300">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-sm text-gray-900 font-semibold border-r border-gray-300">
                  Indian Author (Amount in Rs.)
                </th>
                <th className="px-6 py-3 text-left text-sm text-gray-900 font-semibold">
                  Non-Indian Author (Amount in $)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Academic/ Industry IEEE member
                </td>
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Rs. 7500 + (18% GST) = 8850
                </td>
                <td className="px-6 py-3 text-sm text-gray-900">
                  US $ 150
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Academic/ Industry Non-IEEE Member
                </td>
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Rs. 8500+ (18%GST) = 10030
                </td>
                <td className="px-6 py-3 text-sm text-gray-900">
                  US $ 175
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Non-Author/Listener
                </td>
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Rs. 5500 + (18% GST) = 6490
                </td>
                <td className="px-6 py-3 text-sm text-gray-900">
                  US $ 125
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Additional Paper
                </td>
                <td className="px-6 py-3 text-sm text-gray-900 border-r border-gray-200">
                  Rs. 5000 + (18% GST) = 5900
                </td>
                <td className="px-6 py-3 text-sm text-gray-900">
                  US $ 100
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Registration Process */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Process for registration and payment of fees for Indian Authors
          </h2>
          
          <ol className="space-y-3 list-decimal list-inside text-gray-800 text-sm leading-relaxed">
            <li>
              Participant should login on : <a href="https://learner.vierp.in/events" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">https://learner.vierp.in/events</a>
            </li>
            <li>
              Click on Signup
            </li>
            <li>
              Sign in using Gmail login and password.
            </li>
            <li>
              Go to 'Event' tab
            </li>
            <li>
              Choose the Organizing Institute from the dropdown menu. Select VIT, Pune
            </li>
            <li>
              Choose Event International Conference I4Tech2025 from the dropdown menu.
            </li>
            <li>
              Click on Pay fees.
            </li>
            <li>
              Select Payment Gateway "PAYTM" and proceed.
            </li>
            <li>
              Fill the Google form. Keep transaction id and screenshot of payment done ready before filling Google form: <a href="https://forms.gle/yZA24DaqiP7cMAM67" className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">https://forms.gle/yZA24DaqiP7cMAM67</a>
            </li>
            <li>
              Further instructions for copyright submission by registered authors will be communicated via email by conference team.
            </li>
            <li>
              Deadline for copyright form submission 30th July2025
            </li>
          </ol>
        </div>

        {/* Important Points */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            The authors need to note the following important points for I4Tech2025 conference
          </h2>
          
          <ol className="space-y-3 list-decimal list-inside text-gray-800 text-sm leading-relaxed">
            <li>
              Only accepted, registered and presented papers will be submitted to IEEE for possible inclusion on IEEE Xplore
            </li>
            <li>
              During presentation, if session chairs deny paper for lack of novelty such paper will not be sent further for possible inclusion on IEEE Xplore
            </li>
            <li>
              It is sole responsibility of the authors to ensure plagiarism is less that 10% and AI generated writing zero percent. During camera-ready paper submission if more than 10% plagiarism and AI generated writing is detected, paper will not be submitted for possible inclusion on IEEE Xplore.
            </li>
          </ol>
        </div>

        {/* Footer - Powered by */}
        <div className="text-center py-6 bg-gray-200">
          <p className="text-gray-700 text-sm">
            Powered by <span className="font-semibold text-gray-900">EduplusCampus</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Tickets;