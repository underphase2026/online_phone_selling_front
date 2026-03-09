export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">selling_front</h3>
            <p className="text-sm text-gray-400 mb-4">
              고객님께 가장 합리적이고 투명한 휴대폰 구매 경험을 제공합니다.<br />
              최신 스마트폰과 다양한 요금제를 지금 만나보세요.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">고객센터</h4>
            <ul className="space-y-2 text-sm">
              <li>1588-0000</li>
              <li>평일 09:00 - 18:00 (주말/공휴일 휴무)</li>
              <li>자주 묻는 질문</li>
              <li>1:1 문의</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">안내</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">회사소개</a></li>
              <li><a href="#" className="hover:text-white transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-white transition-colors font-bold">개인정보처리방침</a></li>
              <li><a href="#" className="hover:text-white transition-colors">입점문의</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-500">
          © 2026 selling_front ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
