import React, { useState } from 'react';
import * as yup from 'yup';
import { useAuthStore } from '../store/authStore';
import EyeIcon from '../components/icons/EyeIcon';
import EyeOffIcon from '../components/icons/EyeOffIcon';
import { Page } from '../App';

interface RegisterPageProps {
  onNavigate: (page: Page) => void;
}

const registerSchema = yup.object().shape({
    name: yup.string().required('Vui lòng nhập họ và tên'),
    email: yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
    password: yup.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự').required('Vui lòng nhập mật khẩu'),
    confirmPassword: yup.string()
     .oneOf([yup.ref('password')], 'Mật khẩu không khớp')
     .required('Vui lòng xác nhận mật khẩu'),
});

const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: ''});
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const register = useAuthStore((state) => state.register);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    try {
      await registerSchema.validate(formData, { abortEarly: false });
      register({ name: formData.name, email: formData.email });
      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      onNavigate('login');
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const newErrors: { [key: string]: string } = {};
        err.inner.forEach(error => {
          if (error.path) {
            newErrors[error.path] = error.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-250px)] bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-lg shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Tạo tài khoản mới
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="name" className="font-medium text-gray-700">Họ và Tên</label>
              <input id="name" name="name" type="text" required
                className={`mt-1 appearance-none relative block w-full px-3 py-2.5 border ${errors.name ? 'border-red-500' : 'border-gray-300'} placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                placeholder="Họ và Tên" value={formData.name} onChange={handleChange} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email-address" className="font-medium text-gray-700">Email</label>
              <input id="email-address" name="email" type="email" autoComplete="email" required
                className={`mt-1 appearance-none relative block w-full px-3 py-2.5 border ${errors.email ? 'border-red-500' : 'border-gray-300'} placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                placeholder="Địa chỉ email" value={formData.email} onChange={handleChange} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div className="relative">
              <label htmlFor="password" className="font-medium text-gray-700">Mật khẩu</label>
              <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" required
                className={`mt-1 appearance-none relative block w-full px-3 py-2.5 border ${errors.password ? 'border-red-500' : 'border-gray-300'} placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                placeholder="Mật khẩu" value={formData.password} onChange={handleChange} />
              <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 top-6" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOffIcon className="h-5 w-5 text-gray-500" /> : <EyeIcon className="h-5 w-5 text-gray-500" />}
              </button>
              {errors.password && <p className="text-red-500 text-xs mt-1 -mb-3">{errors.password}</p>}
            </div>
            
            <div>
              <label htmlFor="confirm-password" className="font-medium text-gray-700">Xác nhận mật khẩu</label>
              <input id="confirm-password" name="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" required
                className={`mt-1 appearance-none relative block w-full px-3 py-2.5 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                placeholder="Xác nhận mật khẩu" value={formData.confirmPassword} onChange={handleChange} />
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>
          <div className="flex items-center justify-end">
            <div className="text-sm">
              <button onClick={() => onNavigate('login')} className="font-medium text-gray-600 hover:text-gray-800">
                Đã có tài khoản? Đăng nhập
              </button>
            </div>
          </div>
          <div>
            <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800">
              Đăng ký
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default RegisterPage;