import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './Components/LoginForm';
import PrivateRoute from './Components/PrivateRoute';
import MainLayout from './Components/MainLayout'; // 👈 Thêm layout mới
import TodoList from './Components/TodoList';
import Settings from './Components/Settings'; // 👈 Thêm Settings page
import RegisterForm from './Components/RegisterForm';
import Upcoming from './Components/Upcoming'; // 👈 Thêm Upcoming page
import DailyTasks from './Components/DailyTasks'; // 👈 Thêm DailyTasks page
import { ToastContainer } from 'react-toastify';
import { TodoProvider } from './context/TodoContext';

import 'react-toastify/dist/ReactToastify.css';
function App() {
  return (
    <>
  <TodoProvider>
    <Router>
      <Routes>
        <Route path='/auth/login' element={<LoginForm />} />
        <Route path="/auth/register" element={<RegisterForm />} />

        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/app" element={<TodoList />} />
            <Route path="/upcoming" element={<Upcoming />} /> {/* nếu có */}
            <Route path="/daily" element={<DailyTasks />} /> {/* nếu có */}
            <Route path="/settings" element={<Settings />} /> {/* nếu có */}
          </Route>
        </Route>
      </Routes>
    </Router>
  </TodoProvider>
    
    <ToastContainer />
     </>
  );
}

export default App;
