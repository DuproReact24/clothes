
import React from 'react';
import FacebookIcon from './icons/FacebookIcon';
import YoutubeIcon from './icons/YoutubeIcon';
import TiktokIcon from './icons/TiktokIcon';
import NewsletterForm from './NewsletterForm';


const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">VỀ CHÚNG TÔI</h3>
            <p className="text-sm leading-relaxed">
              YGC Fashion - Group được thành lập tại Việt Nam năm 2020. Công ty E/Hubbie Thương mại và Dịch vụ Vượng Group, được thành lập với mục đích kinh doanh bán lẻ loạt dòng hàng thời trang mới nhất.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">ĐƯỜNG DẪN</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-white">Thông tin liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">THÔNG TIN LIÊN HỆ</h3>
            <ul className="space-y-2 text-sm">
              <li>Địa chỉ: 1234 Tôn Tây Huyện Sóc Sơn, Quận Ba Đình, Hà Nội</li>
              <li>SĐT: 0123456789</li>
              <li><a href="#" className="hover:text-white">Facebook</a></li>
              <li>Email: ngominquocuong1042001@gmail.com</li>
            </ul>
            <div className="flex space-x-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook"><FacebookIcon className="h-6 w-6" /></a>
                <a href="#" className="text-gray-400 hover:text-white" aria-label="Youtube"><YoutubeIcon className="h-6 w-6" /></a>
                <a href="#" className="text-gray-400 hover:text-white" aria-label="Tiktok"><TiktokIcon className="h-6 w-6" /></a>
            </div>
          </div>
          <NewsletterForm />
        </div>
      </div>
      <div className="bg-gray-900 py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          © 2024 YGC Fashion. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
