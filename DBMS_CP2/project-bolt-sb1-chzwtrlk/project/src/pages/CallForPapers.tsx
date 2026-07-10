import React from "react";
import { Link } from "react-router-dom";

const topics = [
  {
    title: "Artificial Intelligence & Machine Learning",
    desc: "Cutting-edge AI/ML research, real-world applications, automation, generative AI, and ethical AI systems."
  },
  {
    title: "Cybersecurity & Digital Forensics",
    desc: "Threat detection, secure systems, cryptography, cyber-physical security, and modern forensics tools."
  },
  {
    title: "Cloud Computing & DevOps",
    desc: "Scalable architectures, cloud-native technologies, serverless computing, CI/CD automation."
  },
  {
    title: "Internet of Things (IoT) & Smart Systems",
    desc: "Smart cities, wearable IoT, industrial IoT, environmental sensing, and edge computing solutions."
  },
  {
    title: "Blockchain & Web3 Innovations",
    desc: "Decentralized systems, smart contracts, digital identity, tokenization, and secure transactions."
  },
  {
    title: "Robotics & Autonomous Systems",
    desc: "Industrial robots, drones, human–robot collaboration, and self-driving system intelligence."
  },
  {
    title: "Data Science & Big Data Analytics",
    desc: "Data engineering, predictive analytics, visualization, and decision-making with large-scale datasets."
  },
  {
    title: "Human–Computer Interaction (HCI) & UI/UX",
    desc: "User experience research, AR/VR interactions, intuitive interfaces, and accessibility design."
  },
  {
    title: "Sustainable Technology & Green Computing",
    desc: "Energy-efficient systems, carbon-aware computing, climate tech innovations, and digital sustainability."
  },
  {
    title: "Quantum Computing & Emerging Tech",
    desc: "Quantum algorithms, hardware advancements, quantum cryptography, and next-gen computation models."
  },
  {
    title: "Healthcare Technology & Bioinformatics",
    desc: "AI-assisted diagnosis, biomedical devices, medical imaging, genomics, and digital health tools."
  },
  {
    title: "Software Engineering & System Optimization",
    desc: "Scalable software systems, performance engineering, algorithms, and secure architecture design."
  },
];

const CallForPapers: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-primary-blue mb-6">Call for Papers</h1>

      <p className="text-lg text-gray-700 mb-10">
        We invite high-quality research papers from students, researchers, and industry professionals across the following domains:
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {topics.map((item, index) => (
          <div
            key={index}
            className="p-6 border rounded-xl shadow-sm hover:shadow-md transition bg-white"
          >
            <h2 className="text-xl font-semibold text-navy-blue">{item.title}</h2>
            <p className="text-gray-600 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Submit Paper Button */}
      <div className="mt-10 text-center">
        <Link
          to="/submit-paper"
          className="inline-block px-6 py-3 bg-primary-blue text-white text-lg rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Submit Your Paper →
        </Link>
      </div>
    </div>
  );
};

export default CallForPapers;
