import { Link } from 'react-router-dom';

export default function PhoneCard({ phone }) {
  return (
    <Link to={`/products/${phone.id}`} className="group relative block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 p-4">
      <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center p-6 relative">
        {phone.isPopular && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10 shadow-sm">
            BEST
          </span>
        )}
        <img 
          src={phone.image} 
          alt={phone.name} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="mt-4">
        {phone.network === "5G" && (
          <span className="inline-block text-[10px] font-bold tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-sm mb-2">5G NETWORK</span>
        )}
        <h3 className="text-lg font-bold text-gray-900 mb-1">{phone.name}</h3>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">{phone.brand}</p>
        <div className="pt-3 border-t border-gray-100 flex items-end justify-between">
          <p className="text-xs text-gray-500">출고가</p>
          <p className="text-lg font-bold text-gray-900">{phone.price.toLocaleString()}원</p>
        </div>
      </div>
    </Link>
  );
}
