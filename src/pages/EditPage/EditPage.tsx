import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, ChevronDown, ArrowLeft } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';

const CATEGORIES_LIST = [
  'Community events', 
  'Crime & Safety', 
  'Culture', 
  'Discounts & Benefits', 
  'Emergencies', 
  'For Seniors', 
  'Health', 
  'Kids & Family'
];

const MOCK_DB: Record<string, any> = {
  '1': { title: 'Title 1', body: 'aaa', category: 'City', publicationDate: 'Aug 11, 2023 04:38' },
  '2': { title: 'Title 2', body: 'aaa', category: 'Health', publicationDate: 'Aug 11, 2023 04:36' },
  '3': { title: 'Title 3', body: 'aaa', category: 'City', publicationDate: 'Aug 11, 2023 04:35' },
  '4': { title: 'Title 4', body: 'aaa', category: 'City', publicationDate: 'Apr 19, 2023 05:14' },
  '5': { title: 'Title 7', body: 'aaa', category: 'City, Health', publicationDate: 'Mar 24, 2023 07:27' }
};

interface FormValues {
  title: string;
  body: string;
  categories: string[];
  date: string;
}

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required').min(3).max(48),
  body: Yup.string().required('Article is required').min(10).max(4000),
  categories: Yup.array().min(1, 'Select at least one category'),
  date: Yup.string().required('Date is required')
});

export const EditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const formik = useFormik<FormValues>({
    initialValues: {
      title: '',
      body: '',
      categories: [],
      date: '' 
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          category: values.categories.join(', '),
        };

        if (id) {
          console.log('UPDATING record:', id, payload);
          await axios.put(`http://localhost:5000/announcements/${id}`, payload);
        }
        
        navigate('/');
      } catch (error) {
        console.error('Error saving data:', error);
        alert('Failed to save data. Check console.');
      }
    }
  });

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/announcements/${id}`)
        .then(response => {
          const data = response.data;
          formik.setValues({
            title: data.title,
            body: data.body || '',
            categories: data.category ? data.category.split(', ') : [],
            date: data.publicationDate || ''
          });
        })
        .catch(() => {
          console.warn('Backend failed, using MOCK data');
          const mockItem = MOCK_DB[id];
          if (mockItem) {
            formik.setValues({
              title: mockItem.title,
              body: mockItem.body,
              categories: mockItem.category ? mockItem.category.split(', ') : [],
              date: mockItem.publicationDate
            });
          }
        });
    }
  }, [id]);

  const handlePublishClick = async () => {
    const errors = await formik.validateForm();
    formik.setTouched({ title: true, body: true, categories: true, date: true });

    if (Object.keys(errors).length > 0) {
      const errorMessages = Object.values(errors).join('\n');
      alert(`Validation failed:\n${errorMessages}`);
    } else {
      formik.handleSubmit();
    }
  };

  const addCategory = (category: string) => {
    if (!formik.values.categories.includes(category)) {
      formik.setFieldValue('categories', [...formik.values.categories, category]);
    }
    setIsDropdownOpen(false);
  };

  const removeCategory = (categoryToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    formik.setFieldValue('categories', formik.values.categories.filter((cat: string) => cat !== categoryToRemove));
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 font-sans text-gray-900">
      <button onClick={() => navigate('/')} className="flex items-center text-gray-500 hover:text-black mb-6 transition">
        <ArrowLeft size={20} className="mr-2" /> 
      </button>
      <h1 className="font-sans font-bold text-[40px] leading-[100%] mb-8 text-black">
        Edit the announcement
      </h1>
      <form className="space-y-8">
        <div>
          <label className="block text-gray-500 font-bold mb-2 text-sm">Title</label>
          <input 
            name="title"
            className={`w-full border rounded-md p-3 focus:outline-none focus:border-blue-500 
              ${formik.touched.title && formik.errors.title ? 'border-red-500' : 'border-gray-300'}`}
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
        </div>
        <div>
          <label className="block text-gray-500 font-bold mb-2 text-sm">Content</label>
          <textarea 
            name="body"
            rows={8} 
            className={`w-full border rounded-md p-3 focus:outline-none focus:border-blue-500 resize-none
              ${formik.touched.body && formik.errors.body ? 'border-red-500' : 'border-gray-300'}`}
            value={formik.values.body}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <div className="text-right text-xs text-gray-400 mt-1">
            {formik.values.body.length} 
          </div>
        </div>
        <div className="relative">
          <label className="block text-xl font-bold text-gray-900">Category</label>
          <p className="text-gray-500 text-sm mb-3">
            Select category so readers know what your announcement is about.
          </p>
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
            className={`border rounded-md p-2 flex items-center justify-between bg-white cursor-pointer min-h-[48px] 
              ${formik.touched.categories && formik.errors.categories ? 'border-red-500' : 
                isDropdownOpen ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'}`}
          >
            <div className="flex flex-wrap gap-2">
              {formik.values.categories.map((cat: string) => (
                <span key={cat} className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-md flex items-center gap-2 font-medium">
                  {cat} 
                  <button type="button" onClick={(e) => removeCategory(cat, e)} className="hover:text-black">
                    <X size={14} strokeWidth={3} />
                  </button>
                </span>
              ))}
            </div>
            <ChevronDown size={20} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </div>

          {isDropdownOpen && (
            <div className="absolute z-20 w-full bg-white rounded-lg shadow-xl mt-2 py-2 border border-gray-100">
              {CATEGORIES_LIST
                .filter(cat => !formik.values.categories.includes(cat))
                .map(cat => (
                  <div key={cat} onClick={() => addCategory(cat)} className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm font-medium text-gray-700">
                    {cat}
                  </div>
                ))
              }
              {CATEGORIES_LIST.every(cat => formik.values.categories.includes(cat)) && (
                <div className="px-4 py-3 text-gray-400 text-sm italic">All selected</div>
              )}
            </div>
          )}
        </div>

        <div>
          <label className="block text-xl font-bold text-gray-900 mb-4">Publication date</label>
          <input 
            name="date"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-blue-500 text-gray-700"
            value={formik.values.date}
            onChange={formik.handleChange}
          />
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="button" 
            onClick={handlePublishClick}
            className="bg-[#FFB02E] hover:bg-orange-400 text-black font-bold py-3 px-10 rounded-full shadow-sm transition"
          >
            Publish
          </button>
        </div>
      </form>
    </div>
  );
};