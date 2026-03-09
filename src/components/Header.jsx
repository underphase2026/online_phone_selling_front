import { Link } from 'react-router-dom';
import { Smartphone, ShoppingBag, User, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Smartphone className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl tracking-tight text-gray-900">selling_front</span>
            </Link>
            <nav className="hidden md:ml-10 md:flex space-x-8">
              <Link to="/products" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">기기변경</Link>
              <Link to="/products" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">요금제</Link>
              <Link to="/products" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">이벤트</Link>
            </nav>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-500 hover:text-blue-600 transition-colors">
              <User className="h-6 w-6" />
            </button>
            <button className="text-gray-500 hover:text-blue-600 transition-colors">
              <ShoppingBag className="h-6 w-6" />
            </button>
          </div>
          <div className="flex md:hidden items-center">
            <button className="text-gray-500 hover:text-blue-600">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
