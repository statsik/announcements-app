import React from 'react'; 
import { useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import type { Announcement } from '../../types'; 

const MOCK_DATA: Announcement[] = [
  { 
    _id: '1', 
    title: 'Title 1', 
    publicationDate: 'Aug 11, 2023 04:38', 
    lastUpdate: 'Aug 11, 2023', 
    category: 'City' 
  },
  { 
    _id: '2', 
    title: 'Title 2', 
    publicationDate: 'Aug 11, 2023 04:36', 
    lastUpdate: 'Aug 11, 2023', 
    category: 'City' 
  },
  { 
    _id: '3', 
    title: 'Title 3', 
    publicationDate: 'Aug 11, 2023 04:35', 
    lastUpdate: 'Aug 11, 2023', 
    category: 'City' 
  },
  { 
    _id: '4', 
    title: 'Title 4', 
    publicationDate: 'Apr 19, 2023 05:14', 
    lastUpdate: 'Apr 19, 2023', 
    category: 'City' 
  },
  { 
    _id: '5', 
    title: 'Title 7', 
    publicationDate: 'Mar 24, 2023 07:27', 
    lastUpdate: 'Mar 24, 2023', 
    category: 'City, Health' 
  },
];

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-10 text-gray-900">Announcements</h1>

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
            {MOCK_DATA.map((item) => (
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

        {MOCK_DATA.length === 0 && (
          <div className="text-center text-gray-400 py-10">
            No records found
          </div>
        )}
      </div>
    </div>
  );
};

