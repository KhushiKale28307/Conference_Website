import React, { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

interface Speaker {
  id: number;
  name: string;
  title: string;
  topic: string;
  bio: string;
  image_url: string;
  social: string;
}

const Speakers: React.FC = () => {
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/api/speakers")
      .then((res) => res.json())
      .then((data) => {
        setSpeakers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching speakers:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-300">
        Loading speakers...
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Our Speakers
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Meet the brilliant minds who will be sharing their expertise at TechConf 2025
          </p>
        </div>

        {speakers.length === 0 ? (
          <p className="text-center text-slate-400">No speakers found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {speakers.map((speaker) => (
              <div
                key={speaker.id}
                className="bg-slate-800/80 rounded-xl overflow-hidden hover:bg-slate-700/80 transition-all duration-300 transform hover:scale-105 border border-slate-700/50 group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={speaker.image_url}
                    alt={speaker.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{speaker.name}</h3>
                  <p className="text-blue-400 mb-3">{speaker.title}</p>
                  <p className="text-purple-400 font-medium mb-3">
                    {speaker.topic}
                  </p>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                    {speaker.bio}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 text-sm">
                      {speaker.social}
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Speakers;