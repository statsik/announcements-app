import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import axios from 'axios';
import type { Announcement } from '../../types';

export const HomePage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Announcement[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3000/announcements')
      .then(response => {
        setData(response.data.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <div className="py-8">
      <h1 className="font-sans font-bold text-[40px] leading-[100%] mb-10 text-black">Announcements</h1>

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
                    onClick={() => navigate(`/edit/${item._id}`)}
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
            No records found. Check if backend is running.
          </div>
        )}
      </div>
    </div>
  );
};