export default function Calculator({ phonePrice, discountType, planPrice, onChangeDiscount, onChangePlan, plans }) {
  // 공시지원금 로직 (가상의 데이터: 출고가의 30%를 일시 지원한다고 가정)
  const subsidyAmount = Math.floor(phonePrice * 0.3 / 1000) * 1000;
  
  // 기기 할부 원금
  const principal = discountType === 'subsidy' ? phonePrice - subsidyAmount : phonePrice;
  // 월 기기 할부금 (24개월) 무이자 가정
  const monthlyDevice = Math.floor(principal / 24);

  // 요금제 베이스 금액
  // 선택약정 로직: 요금제의 25%를 매월 지원
  const monthlyPlanDiscount = discountType === 'contract' ? Math.floor(planPrice * 0.25) : 0;
  const monthlyPlanActual = planPrice - monthlyPlanDiscount;

  // 총 월 납부금액
  const totalMonthly = monthlyDevice + monthlyPlanActual;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
      <div className="p-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">맞춤 견적 계산기</h3>
      </div>
      
      <div className="p-6 space-y-6">
        {/* 할인 유형 선택 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">할인 유형 선택</label>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onChangeDiscount('subsidy')}
              className={`p-3 rounded-xl border text-sm font-medium transition-all ${discountType === 'subsidy' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}`}
            >
              공시지원금<br/>
              <span className="text-xs font-normal opacity-70 mt-1 block">기기값 일시 할인</span>
            </button>
            <button 
              onClick={() => onChangeDiscount('contract')}
              className={`p-3 rounded-xl border text-sm font-medium transition-all ${discountType === 'contract' ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}`}
            >
              선택약정할인<br/>
              <span className="text-xs font-normal opacity-70 mt-1 block">요금 25% 매월 할인</span>
            </button>
          </div>
        </div>

        {/* 요금제 선택 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">요금제 선택</label>
          <select 
            className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-gray-700"
            onChange={(e) => onChangePlan(Number(e.target.value))}
            value={planPrice}
          >
            {plans.map(p => (
              <option key={p.id} value={p.price}>{p.name} (월 {p.price.toLocaleString()}원)</option>
            ))}
          </select>
        </div>

        {/* 계산 결과 (영수증 형태) */}
        <div className="bg-gray-50 rounded-xl p-5 space-y-4 text-sm mt-8 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-500">출고가</span>
            <span className="font-medium text-gray-900">{phonePrice.toLocaleString()} 원</span>
          </div>
          {discountType === 'subsidy' && (
            <div className="flex justify-between items-center text-blue-600">
              <span>공시지원금 할인</span>
              <span className="font-bold">- {subsidyAmount.toLocaleString()} 원</span>
            </div>
          )}
          <div className="pt-3 border-t border-gray-200 flex justify-between items-center font-bold text-gray-900">
            <span>할부 원금</span>
            <span>{principal.toLocaleString()} 원</span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-5 space-y-4 text-sm mt-4 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-500">기본 요금제</span>
            <span className="font-medium text-gray-900">{planPrice.toLocaleString()} 원</span>
          </div>
          {discountType === 'contract' && (
            <div className="flex justify-between items-center text-purple-600">
              <span>선택약정할인 (-25%)</span>
              <span className="font-bold">- {monthlyPlanDiscount.toLocaleString()} 원</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-6 bg-gray-900 text-white mt-auto">
        <div className="flex justify-between items-center mb-1">
          <span className="text-gray-300 font-medium">월 예상 납부금액</span>
          <span className="text-gray-400 text-xs">24개월 할부 기준</span>
        </div>
        <div className="flex items-end gap-2 justify-end mt-2">
          <span className="text-sm text-gray-400 mb-1">월</span>
          <span className="text-3xl font-extrabold text-blue-400">{totalMonthly.toLocaleString()}</span>
          <span className="text-xl font-bold">원</span>
        </div>
      </div>
    </div>
  );
}
