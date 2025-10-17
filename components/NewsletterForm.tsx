
import React, { useState } from 'react';
import * as yup from 'yup';

const schema = yup.object().shape({
  email: yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
});

const NewsletterForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      await schema.validate({ email });
      // Here you would typically send the email to your backend
      console.log('Subscribed with email:', email);
      setSuccess(true);
      setEmail('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (validationError) {
      if (validationError instanceof yup.ValidationError) {
        setError(validationError.message);
      }
    }
  };

  return (
    <div>
        <h3 className="text-white text-lg font-semibold mb-4">ĐĂNG KÝ NHẬN TIN</h3>
        <p className="text-sm mb-4">Nhận thông tin sản phẩm mới nhất và các chương trình khuyến mãi.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="Nhập email của bạn"
                className="flex-grow bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 placeholder-gray-400 border border-transparent"
                aria-label="Email for newsletter"
            />
            <button
                type="submit"
                className="bg-red-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
                Đăng ký
            </button>
        </form>
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        {success && <p className="text-green-400 text-sm mt-2">Cảm ơn bạn đã đăng ký!</p>}
    </div>
  );
};

export default NewsletterForm;
