import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { phones, plans } from '../data/mockData';
import Calculator from '../components/Calculator';
import { ChevronRight, Smartphone, Battery, Maximize } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const phone = phones.find(p => p.id === Number(id));

  const [discountType, setDiscountType] = useState('subsidy'); // 'subsidy' or 'contract'
  const [planPrice, setPlanPrice] = useState(plans[0].price);

  if (!phone) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold bg-gray-900 mb-4 text-white p-4 rounded-xl">상품을 찾을 수 없습니다</h2>
          <Link to="/products" className="text-blue-600 hover:underline">목록으로 돌아가기</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-600">홈</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link to="/products" className="hover:text-blue-600">기기변경</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">{phone.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Product Images & Specs */}
          <div className="lg:col-span-7 space-y-10">
            {/* Image Viewer */}
            <div className="bg-white rounded-3xl p-10 flex items-center justify-center shadow-sm border border-gray-100 aspect-square">
              <img src={phone.image} alt={phone.name} className="w-4/5 h-4/5 object-contain hover:scale-105 transition-transform duration-500" />
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-sm">{phone.network}</span>
                <span className="uppercase text-gray-500 font-medium text-sm tracking-wider">{phone.brand}</span>
              </div>
              <h1 className="text-4xl font-black text-gray-900 mb-4">{phone.name}</h1>
              <p className="text-xl text-gray-500 mb-8">당신의 일상을 바꿀 혁신적인 스마트폰</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                  <Smartphone className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-500 mb-1">용량</p>
                  <p className="font-bold text-gray-900 text-sm whitespace-pre-wrap">{phone.specs.storage.replace(' / ', '\n')}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                  <div className="w-6 h-6 mx-auto mb-2 rounded-full bg-gradient-to-tr from-gray-200 to-gray-400"></div>
                  <p className="text-xs text-gray-500 mb-1">색상</p>
                  <p className="font-bold text-gray-900 text-sm whitespace-pre-wrap">{phone.specs.color.split(' / ')[0]} 등</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                  <Maximize className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-500 mb-1">화면</p>
                  <p className="font-bold text-gray-900 text-sm whitespace-pre-wrap">{phone.specs.screen}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                  <Battery className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-500 mb-1">배터리</p>
                  <p className="font-bold text-gray-900 text-sm whitespace-pre-wrap">{phone.specs.battery}</p>
                </div>
              </div>
            </div>
            
            <div className="prose max-w-none pt-10 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">상품 상세정보</h3>
              <p className="text-gray-600 mt-4 leading-relaxed">
                {phone.name}은(는) 혁신적인 카메라 시스템, 강력한 퍼포먼스, 하루 종일 지속되는 배터리를 자랑합니다. 
                차세대 프로세서를 탑재하여 그 어떤 작업도 매끄럽게 처리할 수 있습니다. 
                더 넓은 디스플레이와 얇아진 베젤로 몰입감 넘치는 콘텐츠를 즐겨보세요.
              </p>
            </div>
          </div>

          {/* Right: Calculator & Checkout */}
          <div className="lg:col-span-5 relative">
            <Calculator 
              phonePrice={phone.price}
              discountType={discountType}
              onChangeDiscount={setDiscountType}
              planPrice={planPrice}
              onChangePlan={setPlanPrice}
              plans={plans}
            />
            
            <div className="mt-6">
              <Link 
                to="/checkout"
                state={{ phone, discountType, planPrice }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-5 rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
              >
                가입 신청하기 <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
