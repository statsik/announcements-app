import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Search, Filter } from 'lucide-react';
import axios from 'axios';
import type { Announcement } from '../../types';

const CATEGORIES_LIST = [
  'All',
  'Community events', 
  'Crime & Safety', 
  'Culture', 
  'Discounts & Benefits', 
  'Emergencies', 
  'For Seniors', 
  'Health', 
  'Kids & Family'
];

export const HomePage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Announcement[]>([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const params: any = {};
    if (searchTerm) params.search = searchTerm;
    if (selectedCategory !== 'All') params.category = selectedCategory;

    axios.get('http://localhost:3000/announcements', { params })
      .then(response => {
        setData(response.data.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="py-8">
      <h1 className="font-sans font-bold text-[40px] leading-[100%] mb-8 text-black">Announcements</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input 
            className="w-full border border-gray-300 rounded-md py-2.5 pl-10 pr-4 focus:outline-none focus:border-blue-500 transition"
            placeholder="Search by title or body..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative w-full md:w-1/4">
          <Filter className="absolute left-3 top-3 text-gray-400" size={20} />
          <select 
            className="w-full border border-gray-300 rounded-md py-2.5 pl-10 pr-4 focus:outline-none focus:border-blue-500 bg-white appearance-none cursor-pointer"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {CATEGORIES_LIST.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-4 pr-4 text-sm font-bold text-gray-900 w-1/4">Title</th>
              <th className="py-4 pr-4 text-sm font-bold text-gray-900 w-1/4">Publication date</th>
              <th className="py-4 pr-4 text-sm font-bold text-gray-900 w-1/4">Last update</th>
              <th className="py-4 pr-4 text-sm font-bold text-gray-900 w-1/4">Categories</th>
              <th className="py-4 text-sm font-bold text-gray-900 w-10"></th> 
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
                <td className="py-5 pr-4 text-sm text-gray-900 font-medium">
                  {item.title}
                </td>
                <td className="py-5 pr-4 text-sm text-gray-600">
                  {item.publicationDate}
                </td>
                <td className="py-5 pr-4 text-sm text-gray-600">
                  {item.lastUpdate}
                </td>
                <td className="py-5 pr-4 text-sm text-gray-900">
                  {item.category}
                </td>
                <td className="py-5 text-right">
                  <button 
                    onClick={() => navigate(`/announcements/${item._id}`)}
                    className="p-2 text-gray-400 hover:text-black rounded-lg transition"
                    title="Edit"
                  >
                    <Pencil size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No records found.
          </div>
        )}
      </div>
    </div>
  );
};