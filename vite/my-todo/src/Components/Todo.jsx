export default function Todo({ todo, onDelete, onToggle, onEdit }) {
  const formattedDate = new Date(todo.date).toLocaleDateString('vi-VN');
  const now = new Date();
  const dateOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const overDue = new Date(todo.date) < dateOnly && !todo.completed;
  return (
      <div
    
      className={ overDue ? `flex w-250 items-start justify-between bg-white
          dark:bg-gray-800 p-4 rounded shadow mb-3 border-l-4
           border-red-500 animate-pulse` 
           : `flex w-250 items-start justify-between bg-white  dark:bg-gray-800 p-4 rounded shadow mb-3 border-l-4 
      
      ${todo.priority === 'High' ? 'border-red-500' 
      : todo.priority === 'Medium' ? 'border-yellow-500' 
      : todo.priority === 'Low' ? 'border-blue-500' : '' 
      }
      ${
        todo.completed ? ' opacity-30' : ''
      }
      `
      
    }
    >
      <div className="flex-1">
        <p
          className={`text-lg font-medium break-words mb-2 ${
            todo.completed ? 'line-through text-gray-500' : 'text-gray-800 dark:text-white'
          }`}
          style={{ wordBreak: 'break-word' }} // Thêm dòng này nếu Tailwind chưa đủ
        >
          {todo.text}
        </p>
        <p className="text-sm mb-2 text-gray-600 dark:text-gray-300">{todo.description}</p>
        <p className={overDue ? "font-black text-xs text-gray-500 dark:text-red-400 mt-1" : "text-xs text-gray-500 dark:text-gray-400 mt-1"} >
          📅 {todo.isDaily ? 'Daily Todo' : formattedDate}
          </p>
        <p className={`
            ${todo.priority === 'High' ? 'text-red-500' 
            : todo.priority === 'Medium' ? 'text-yellow-500' 
            : todo.priority === 'Low' ? 'text-blue-500' : '' 
            }
            font-semibold
           text-xs   mt-2
           `}>🚩 {todo.priority}</p>
      </div>

      <div className="flex gap-2 ml-4">
        <button
          onClick={() => onToggle(todo._id)}
          className="px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded"
          title="Đánh dấu hoàn thành"
        >
          ✔
        </button>
        <button
          onClick={() => onDelete(todo._id)}
          className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
          title="Xóa"
        >
          ❌
        </button>
        <span></span>
        <button
          onClick={() => onEdit(todo)}
          className="px-2 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
          title="Sửa"
        >
          ✏️
        </button>
      </div>
    </div>
  );
}
