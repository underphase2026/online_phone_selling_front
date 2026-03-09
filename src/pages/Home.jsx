import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Battery } from 'lucide-react';
import PhoneCard from '../components/PhoneCard';
import { phones } from '../data/mockData';

export default function Home() {
  const popularPhones = phones.filter(p => p.isPopular);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-[#0f172a] overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            새로운 세상을<br />
            가장 합리적으로 만나는 방법
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-10 max-w-2xl mx-auto">
            공시지원금부터 선택약정 할인까지, 복잡한 통신 요금을 한눈에 쉽고 투명하게 비교해보세요.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/products" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all flex items-center gap-2 text-lg">
              기기 살펴보기 <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">빠른 배송 및 개통</h3>
              <p className="text-gray-600">당일 도착, 즉시 개통 서비스로 기다림 없이 새로운 기기를 만나보세요.</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">투명한 가격 정찰제</h3>
              <p className="text-gray-600">숨은 조건 없이 모든 할인 혜택을 있는 그대로 투명하게 보여드립니다.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Battery className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">중고보상 프로그램</h3>
              <p className="text-gray-600">기존 기기를 최고가로 매입하여 새로운 기기 구매 부담을 낮춰드립니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">이달의 추천 특가 폰</h2>
              <p className="text-gray-600">가장 많은 고객님이 선택하신 인기 모델입니다.</p>
            </div>
            <Link to="/products" className="hidden sm:flex text-blue-600 font-medium items-center hover:text-blue-800 transition-colors">
              전체보기 <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularPhones.map(phone => (
              <PhoneCard key={phone.id} phone={phone} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/products" className="inline-block border border-gray-300 rounded-full px-6 py-3 font-medium text-gray-700 hover:bg-gray-100 transition-colors">
              전체 기기 보기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
