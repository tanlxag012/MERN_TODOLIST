import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api/api";
const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/app'; // nếu không có state thì mặc định về /app
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const token = localStorage.getItem('token');
    try {
      if (token) {
        await api.get('/todos', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        navigate('/app');
      }
    } catch (err) {
      console.log(err);
    }
  };

  const login = async (e) => {
    e.preventDefault();

    if(!username || !password) {
      setError("Vui lòng nhập đủ thông tin");
      return;
    }

    setLoading(true); // bắt đầu loading

    try {
      const res = await api.post(`/auth/login`, { username, password });
      localStorage.setItem('token', res.data.token);
      navigate(from, { replace: true });
    } catch (error) {
      setError(error.response.data.message);
    } finally {
      setLoading(false); // tắt loading
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <form
        onSubmit={login}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">Đăng nhập</h2>

        <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Tên đăng nhập:
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className=" w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />

        <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          Mật khẩu:
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />

        {error && (
          <p className="mb-4 text-sm text-red-500 font-semibold">{error}</p>
        )}

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded w-full flex justify-center items-center gap-2"
        >
          {loading && (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          )}
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
          <button
          type="button"
          onClick={() => navigate('/auth/register')}
          className="mt-4 w-full text-sm text-gray-700 dark:text-gray-300 hover:underline text-center"
        >
          Chưa có tài khoản? Đăng kí ngay
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
