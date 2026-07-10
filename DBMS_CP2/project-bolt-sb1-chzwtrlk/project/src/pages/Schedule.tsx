import React, { useEffect, useState } from 'react';
import { Clock, Users, MapPin } from 'lucide-react';

type Event = {
  id: number;
  day: string;
  date: string;
  time: string;
  title: string;
  type: string;
  speaker: string;
  location: string;
  duration: string;
};

const Schedule: React.FC = () => {
  const [sessions, setSessions] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/api/schedule")
      .then((res) => res.json())
      .then((data) => {
        setSessions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching schedule:", err);
        setLoading(false);
      });
  }, []);

  const getEventTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'keynote': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'talk': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'workshop': return 'bg-green-100 text-green-700 border-green-300';
      case 'panel': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'networking': return 'bg-slate-100 text-slate-600 border-slate-300';
      case 'competition': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-slate-100 text-slate-600 border-slate-300';
    }
  };

  if (loading) {
    return <p className="text-center text-blue-700 py-20 text-lg">Loading schedule...</p>;
  }

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
            Conference Schedule
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            Explore all the sessions, talks, and workshops planned for the conference.
          </p>
        </div>

        {/* Schedule List */}
        <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 shadow-sm">
          <div className="space-y-6">

            {sessions.map((event) => (
              <div
                key={event.id}
                className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 
                lg:space-x-6 p-6 bg-white rounded-xl shadow-md border border-slate-200
                hover:shadow-lg hover:border-blue-300 transition duration-300"
              >

                {/* Time */}
                <div className="flex-shrink-0 lg:w-32">
                  <div className="flex items-center space-x-2 text-blue-700 font-semibold">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {event.duration}
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-grow">

                  {/* Title + Type */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-800">
                      {event.title}
                    </h3>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getEventTypeColor(event.type)}`}
                    >
                      {event.type}
                    </span>
                  </div>

                  {/* Speaker + Location */}
                  <div className="flex flex-col sm:flex-row sm:items-center 
                    space-y-2 sm:space-y-0 sm:space-x-4 text-slate-600">

                    {event.speaker && (
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-blue-700" />
                        <span>{event.speaker}</span>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-blue-700" />
                      <span>{event.location}</span>
                    </div>

                    <div className="text-sm text-slate-500">
                      {event.day} • {new Date(event.date).toDateString()}
                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};

export default Schedule;
