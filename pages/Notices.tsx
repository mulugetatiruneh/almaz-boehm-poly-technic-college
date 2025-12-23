
import React, { useState, useEffect } from 'react';
import { Notice } from '../types';
import { NOTICES as staticNotices } from '../constants';

const Notices: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | 'Urgent' | 'Academic' | 'General' | 'Event'>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch('api_get_data.php?type=notices');
        const data = await response.json();
        // Rename keys from DB to match Interface if needed
        const mappedData = data.map((n: any) => ({
          id: n.id.toString(),
          title: n.title,
          date: n.date_posted,
          content: n.content,
          type: n.type
        }));
        setNotices(mappedData);
      } catch (err) {
        console.error("Notice fetch failed, falling back to static data.");
        setNotices(staticNotices);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  const filteredNotices = notices.filter(n => {
    const matchesFilter = filter === 'All' || n.type === filter;
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || 
                          n.content.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'Urgent': return 'bg-red-100 text-red-600 border-red-200';
      case 'Academic': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'Event': return 'bg-green-100 text-green-600 border-green-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16 animate-fadeIn">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">Official Notice Board</h1>
          <p className="text-gray-600">Dynamic updates directly from the Almaz College registrar.</p>
        </div>

        <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap justify-center gap-2">
            {['All', 'Urgent', 'Academic', 'Event', 'General'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  filter === cat ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-gray-600 border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
            <input 
              type="text" 
              placeholder="Search notices..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {loading ? (
             <div className="text-center py-10"><i className="fa-solid fa-circle-notch animate-spin text-3xl text-blue-900"></i></div>
          ) : filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <div 
                key={notice.id} 
                className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 group"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getTypeStyle(notice.type)}`}>
                        {notice.type}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center">
                        <i className="fa-regular fa-calendar mr-2"></i> {notice.date}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">
                      {notice.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed">{notice.content}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <i className="fa-regular fa-bell-slash text-5xl text-gray-200 mb-4"></i>
              <p className="text-gray-500 italic">No announcements found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notices;
