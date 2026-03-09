import { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { plans } from '../data/mockData';
import { CheckCircle2, ChevronLeft } from 'lucide-react';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { phone, discountType, planPrice } = location.state || {};
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });

  if (!phone) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-xl text-gray-600 mb-4">선택된 상품이 없습니다.</p>
        <Link to="/products" className="text-blue-600 font-bold hover:underline">상품 목록으로 가기</Link>
      </div>
    );
  }

  const selectedPlan = plans.find(p => p.price === planPrice);

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = () => {
    setStep(3); // 완료 화면
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {step < 3 && (
          <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-900 mb-8 font-medium transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" /> 뒤로가기
          </button>
        )}

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gray-900 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-blue-600 rounded-full opacity-20 blur-2xl"></div>
            <h1 className="text-3xl font-bold mb-2">가입 신청서</h1>
            <p className="text-gray-400">안전하고 빠르게 가입 절차를 진행합니다.</p>
            
            {/* Step Indicator */}
            {step < 3 && (
              <div className="flex gap-2 mt-8">
                <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-blue-500' : 'bg-gray-700'}`}></div>
                <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-blue-500' : 'bg-gray-700'}`}></div>
              </div>
            )}
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-bold text-gray-900 border-b pb-4">1. 가입 정보 확인</h2>
                
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex gap-6 items-center">
                  <img src={phone.image} alt={phone.name} className="w-24 h-24 object-contain bg-white rounded-xl p-2 shadow-sm" />
                  <div>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full mb-2 inline-block">선택 기기</span>
                    <h3 className="text-lg font-bold text-gray-900">{phone.name}</h3>
                    <p className="text-gray-500 text-sm mt-1">{phone.specs.storage} / {phone.specs.color}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-2xl p-5">
                    <p className="text-sm text-gray-500 mb-1">할인 유형</p>
                    <p className="font-bold text-gray-900">{discountType === 'subsidy' ? '공시지원금 (기기할인)' : '선택약정 (요금할인 25%)'}</p>
                  </div>
                  <div className="border border-gray-200 rounded-2xl p-5">
                    <p className="text-sm text-gray-500 mb-1">선택 요금제</p>
                    <p className="font-bold text-gray-900">{selectedPlan?.name}</p>
                  </div>
                </div>

                <button onClick={handleNext} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all text-lg mt-8">
                  정보 확인 및 다음 단계
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <h2 className="text-xl font-bold text-gray-900 border-b pb-4">2. 가입자 정보 입력</h2>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">이름</label>
                  <input 
                    type="text" required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" 
                    placeholder="홍길동"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">연락처</label>
                  <input 
                    type="tel" required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" 
                    placeholder="010-0000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">배송 주소</label>
                  <input 
                    type="text" required
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" 
                    placeholder="서울특별시 강남구 테헤란로..."
                  />
                </div>

                <div className="pt-6 border-t mt-8 flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-all">
                    이전
                  </button>
                  <button type="submit" className="flex-[2] bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl shadow-lg transition-all">
                    신청 완료하기
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-20 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">가입 신청이 완료되었습니다!</h2>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                  고객님의 소중한 신청 정보가 정상적으로 접수되었습니다. 담당자가 곧 연락드리겠습니다.
                </p>
                <div className="inline-block border border-gray-200 bg-gray-50 p-6 rounded-2xl mb-8">
                  <p className="text-sm text-gray-500 mb-2">접수 번호</p>
                  <p className="text-2xl font-mono font-bold text-gray-900 tracking-wider">ORD-2026-{Math.floor(Math.random()*10000)}</p>
                </div>
                <p className="text-sm text-gray-400">3초 후 메인 화면으로 이동합니다...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
