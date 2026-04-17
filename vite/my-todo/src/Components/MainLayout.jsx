import AddTaskForm from "./AddTaskForm";
import { Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState, useRef } from "react";
import { addTodo,fetchTodos } from "../api/fetchTodoFunc";
import { useTodos } from "../context/TodoContext";
const MainLayout = () => {
  const navigate = useNavigate();
  const [addFormData, setAddFormData] = useState({ text: "", description: "" });
  const [collapsed, setCollapsed] = useState(false); // 👈 Trạng thái thu gọn
  const [showAddForm, setShowAddForm] = useState(false); // 👈 State popup
  const { setTodos } = useTodos();
  const isDay = (new Date().getHours()) > 6 && (new Date().getHours()) < 18;
  const addTaskFormRef = useRef(null);
  const handleLogout = () => {
    const confirmLogout = window.confirm("Bạn có chắc muốn logout không?");
    if (confirmLogout) {
      localStorage.removeItem('token');
      toast.success("Đăng xuất thành công!", {
        position: "top-right",
        autoClose: 1500,
      });
      setTimeout(() => navigate('/auth/login'), 1500); // Cho toast hiển thị xíu rồi mới chuyển trang
    }
  };
  const onAdd = async (text, description, date, priority, isDaily) => {
      
    await addTodo(text, description, date, priority, isDaily);
    // fetch todos theo ngày hiện tại nếu đang ở trang today hoặc fetch all todos nếu đang ở trang upcoming
    const todos = await fetchTodos(location.pathname === '/app' ? new Date() : null);
    setTodos(todos);
    setShowAddForm(false);
  }
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-64 bg-white dark:bg-gray-800 p-4 shadow-lg flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">📝 Menu</h2>
          <button onClick={() => {setShowAddForm(true)}} className="block w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded px-2 text-white"> ➕ Add Todo </button>

          <button onClick={() => navigate('/app')} className="block w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded px-2 text-white"> {isDay ? '☀️' :'🌙'} Today</button>
          {/* <button onClick={() => setCollapsed(!collapsed)} className="block w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded px-2 text-white"> {collapsed ? '➡️ Expand Menu' : '⬅️ Collapse Menu'} </button> */}
          <button onClick={() => navigate('/upcoming')} className="block w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded px-2 text-white">📅 Upcoming</button>
          
          <button onClick={() => navigate('/daily')} className="block w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded px-2 text-white">⏰ Daily Tasks</button>
          {/* <button onClick={() => navigate('/settings')} className="block w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded px-2 text-white">⚙️ Settings</button> */}
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded mt-4"
        >
          🚪 Logout
        </button>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </div>
      {/* Popup AddTaskForm */}
      {showAddForm && (
        <div className="fixed inset-0 bg-gray bg-opacity-40 flex items-center justify-center z-50"
          onClick={() => {
            if (addFormData.text || addFormData.description) {
              if (window.confirm('Bạn có chắc muốn hủy? Mọi thay đổi sẽ không được lưu.')) {
                setShowAddForm(false);
                // setAddFormData({ text: "", description: "" });
              }
            } 
            else 
              {
                setShowAddForm(false);
                // setAddFormData({ text: "", description: "" });
              }
          }} // Click bên ngoài form sẽ đóng popup
        >
            <div className="min-w-2xl" onClick={e => e.stopPropagation()} // Ngăn không cho click bên trong form đóng popup
            >
            <AddTaskForm ref ={addTaskFormRef}
                onCancel={() => setShowAddForm(false)}
                onAdd={onAdd}  
                onFormDataChange={setAddFormData}          
            />
            </div>
           
          
        </div>
      )}
    </div>
  );
};

export default MainLayout;
