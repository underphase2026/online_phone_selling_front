import { useState } from 'react';
import PhoneCard from '../components/PhoneCard';
import { phones } from '../data/mockData';
import { Filter, Search } from 'lucide-react';

export default function ProductList() {
  const [filter, setFilter] = useState('all');

  const filteredPhones = phones.filter(p => {
    if (filter === 'all') return true;
    return p.brand === filter;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">전체 기기</h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            
            {/* Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  전체
                </button>
                <button 
                  onClick={() => setFilter('samsung')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'samsung' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  삼성
                </button>
                <button 
                  onClick={() => setFilter('apple')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'apple' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  애플
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <input 
                type="text" 
                placeholder="모델명 검색" 
                className="w-full sm:w-64 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPhones.map(phone => (
            <PhoneCard key={phone.id} phone={phone} />
          ))}
          {filteredPhones.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500">
              해당하는 기기가 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
