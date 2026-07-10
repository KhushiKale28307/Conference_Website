import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, BookOpen, Award, Microscope, ChevronRight, School, Target } from 'lucide-react';

const Home: React.FC = () => {
  const highlights = [
    { icon: <Calendar className="w-6 h-6" />, title: "4 Days", description: "October 8–11, 2025" },
    { icon: <Users className="w-6 h-6" />, title: "100+ Speakers", description: "Global experts" },
    { icon: <BookOpen className="w-6 h-6" />, title: "10+ Events", description: "Workshops & talks" }
  ];

  const paperDomains = [
    {
      number: "1.",
      title: "Artificial Intelligence & Machine Learning",
      description: "Cutting-edge AI/ML research, real-world applications, automation, generative AI, and ethical AI systems."
    },
    {
      number: "2.",
      title: "Cybersecurity & Digital Forensics",
      description: "Threat detection, secure systems, cryptography, cyber-physical security, and modern forensics tools."
    },
    {
      number: "3.",
      title: "Cloud Computing & DevOps",
      description: "Scalable architectures, cloud-native technologies, serverless computing, CI/CD automation."
    },
    {
      number: "4.",
      title: "Internet of Things (IoT) & Smart Systems",
      description: "Smart cities, wearable IoT, industrial IoT, environmental sensing, and edge computing solutions."
    },
    {
      number: "5.",
      title: "Blockchain & Web3 Innovations",
      description: "Decentralized systems, smart contracts, digital identity, asset tokenization, and secure transactions."
    },
    {
      number: "6.",
      title: "Robotics & Autonomous Systems",
      description: "Industrial robots, drone technologies, human–robot collaboration, and self-driving system intelligence."
    },
    {
      number: "7.",
      title: "Data Science & Big Data Analytics",
      description: "Data engineering, predictive analytics, visualization, and decision-making with large-scale datasets."
    },
    {
      number: "8.",
      title: "Human–Computer Interaction (HCI) & UI/UX",
      description: "User experience research, AR/VR interactions, intuitive interfaces, and accessibility design."
    },
    {
      number: "9.",
      title: "Sustainable Technology & Green Computing",
      description: "Energy-efficient systems, carbon-aware computing, climate tech innovations, and digital sustainability."
    },
    {
      number: "10.",
      title: "Quantum Computing & Emerging Tech",
      description: "Quantum algorithms, hardware advancements, quantum cryptography, and next-gen computation models."
    },
    {
      number: "11.",
      title: "Healthcare Technology & Bioinformatics",
      description: "AI-assisted diagnosis, biomedical devices, medical imaging tech, genomics, and digital health tools."
    },
    {
      number: "12.",
      title: "Software Engineering & System Optimization",
      description: "Scalable software systems, performance engineering, algorithms, and secure architecture design."
    }
  ];

  return (
    <div className="relative bg-white">

      {/* HERO SECTION (Updated, NO logic changed) */}
      <section className="relative min-h-screen flex items-center justify-center">
        
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/src/campus-bg.jpg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Blue transparent overlay */}
        <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[1px]"></div>

        <div className="relative text-center max-w-4xl mx-auto px-4 py-20 z-10">
          
          <Microscope className="w-16 h-16 text-white mx-auto mb-8 drop-shadow-lg" />

          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-xl">
            International Conference
          </h1>

          <p className="text-2xl md:text-3xl text-blue-100 font-semibold mb-3 drop-shadow">
            Vishwakarma Institute of Technology, Pune
          </p>

          <p className="text-blue-200 text-lg md:text-xl font-light mb-12 tracking-wide drop-shadow">
            Collaborate • Innovate • Advance
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/tickets"
              className="bg-white text-blue-900 px-10 py-3 rounded-lg font-semibold text-sm 
              hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl"
            >
              Register Now
            </Link>

            <Link
              to="/submit-paper"
              className="bg-transparent text-white px-10 py-3 rounded-lg font-semibold text-sm 
              hover:bg-white/20 transition-all border border-white/40 backdrop-blur-sm"
            >
              Submit Paper
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {highlights.map((h, i) => (
              <div key={i} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-full mb-4 group-hover:bg-blue-100 transition-colors">
                  <div className="text-blue-800">{h.icon}</div>
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-1">{h.title}</h3>
                <p className="text-gray-600 text-sm">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT CONFERENCE */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-light text-gray-900 mb-6">
            About the Conference
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            VIT Pune brings global experts together to explore advancements in chemical sciences,
            biotechnology, AI in healthcare, and interdisciplinary technologies.
          </p>
        </div>
      </section>

      {/* DOMAINS & ABOUT COLLEGE */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* DOMAINS */}
            <div className="bg-white rounded-lg">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-5 h-5 text-blue-800" />
                <h2 className="text-xl font-semibold text-gray-900">Domains for Papers</h2>
              </div>

              <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4">
                {paperDomains.map((domain, i) => (
                  <div key={i} className="pb-6 border-b border-gray-100 last:border-b-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <span className="text-blue-800 font-bold text-sm pt-0.5">{domain.number}</span>
                      <div>
                        <h3 className="text-gray-900 font-medium text-sm mb-2">{domain.title}</h3>
                        <p className="text-gray-600 text-xs leading-relaxed">{domain.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <Link
                  to="/submit-paper"
                  className="inline-flex items-center gap-2 bg-blue-800 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-900 transition-colors shadow-sm"
                >
                  Submit Your Paper
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* ABOUT COLLEGE */}
            <div className="bg-white p-6 rounded-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <School className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900">About College</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">VIT, Pune</h3>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    Vishwakarma Institute of Technology, Pune, is an autonomous institute permanently 
                    affiliated with the Savitribai Phule Pune University. The Institute was granted 
                    autonomous status in AY 2008-09, valid until 2030. The Institute ranks among the 
                    premier technical institutes in the western region of India.
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-blue-900">Vision</h3>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    To be a globally acclaimed Institute in Technical Education and Research for 
                    holistic socio-economic development.
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 mt-1.5 bg-blue-600 rounded-full mr-3"></span>
                      <span className="text-gray-600 text-sm">Autonomous Institute Status</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 mt-1.5 bg-blue-600 rounded-full mr-3"></span>
                      <span className="text-gray-600 text-sm">Affiliated with SPPU</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 mt-1.5 bg-blue-600 rounded-full mr-3"></span>
                      <span className="text-gray-600 text-sm">Premier Technical Institute</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 mt-1.5 bg-blue-600 rounded-full mr-3"></span>
                      <span className="text-gray-600 text-sm">Research & Innovation Focus</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-12 bg-blue-900">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-white text-lg font-medium mb-3">
            Join the International Conference
          </h3>
          <p className="text-blue-200 text-sm mb-6">
            Be part of groundbreaking discussions and networking opportunities
          </p>
          <Link
            to="/tickets"
            className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-2 rounded text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Register Today
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
