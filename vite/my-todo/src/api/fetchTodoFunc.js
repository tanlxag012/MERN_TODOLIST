import api from "../api/api";
import { toast } from "react-toastify";


export const addTodo = async (text, description, date, priority, isDaily) => {
    const isToday = (new Date(date)).toDateString() === (new Date()).toDateString();
  
    if (!text) {
      alert("Vui lòng nhập nội dung công việc.");
    } else if (!priority) {
      alert("Vui lòng chọn priority công việc.");
    };
    const res = await api.post(`/todos`, {
      text,
      description,
      date,
      priority,
      isDaily
    }, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    toast.success("Thêm công việc thành công!", {
        position: "top-right",
        autoClose: 1500,
      });
    if (isToday) {
      return res.data;
    }
    return;
  };

export const fetchTodos = async (day) => {
    const query = day ? `?date=${day.getFullYear()}-${day.getMonth() + 1}-${day.getDate()}` : '';
    try {
      const res = await api.get(`/todos?date=${query}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return res.data;
    } catch (e) {
      console.log(e);
    }
  };
export const fetchDailyTodos = async () => {
    try {
      const res = await api.get(`/todos/daily`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return res.data;
    } catch (e) {
      console.log(e);
    }
  };

export const deleteTodo = async (id) => {
  try {
    const isConfirmed = confirm("Bạn có chắc chắn muốn xóa công việc này?");
    if (!isConfirmed) return false;

    await api.delete(`/todos/${id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });

    return true;
  } catch (error) {
    if (error.response?.status === 401) {
      location.href = 'auth/login';
    }
    return false;
  }
};

export const toggleComplete = async (id) => {
  try {
    const res = await api.put(`/todos/${id}`, {}, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    return res;
  } catch (error) {
    if (error.response?.status === 401) {
      location.href = 'auth/login';
    }
  }
    
    // setTodos(todos.map((todo) => (todo._id === id ? res.data : todo)));
  };

export const updateTodo = async (id, text, description, date, priority) => {
  try {
    const res = await api.put(`/todos/edit/${id}`, { text, description, date, priority }, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    return res.data;
  } catch (error) {
    if (error.response?.status === 401) {
      location.href = 'auth/login';
    }
  }
}