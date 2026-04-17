// src/components/AddTaskForm.jsx
import  { useRef, useState, useEffect } from "react";
import DatePicker from "react-datepicker";

const AddTaskForm = ({ onCancel, onAdd,onFormDataChange }) => {
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(new Date());
  const [priority, setPriority] = useState('Low');
  const [isDaily, setIsDaily] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const taskRef = useRef(null);
  
  // Sử dụng useRef để tự động focus vào input khi component được render
  useEffect(() => {
    if (taskRef.current) {
      taskRef.current.focus();
    }
  }, []);
  useEffect(() => {
    if (onFormDataChange) {
      onFormDataChange({ text, description });
    }
  }, [text, description, onFormDataChange]);

 

  const handleOnCancel = () => {
    if (text || description) {
      if (window.confirm('Bạn có chắc muốn hủy? Mọi thay đổi sẽ không được lưu.')) {
        onCancel();
      }

    } else {
      onCancel();
    
  }
}
  return (
    <div className=" mb-6 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-2xl w-full" style={{boxShadow: '0 6px 42px rgba(0, 0, 0, 1)'}} >
      <textarea
      ref={taskRef}
      value={text}
      onChange={(e) => {setText(e.target.value)}}
        type="text"
        placeholder="Task name"
        className="w-full mb-2 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:text-white"
      />
      <textarea
        
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="w-full mb-2 p-2 border border-gray-300 rounded dark:bg-gray-700 dark:text-white"
      />

      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => setShowDatePicker(!showDatePicker)}
          className="flex items-center gap-1 border px-3 py-1 dark:text-white rounded text-sm "
        >
          📅 {dueDate.toLocaleDateString()}
        </button> 
        {/* DatePicker hiển thị nếu showDatePicker === true */}
        {showDatePicker && (
          <div className="absolute z-10 top-12 dark:text-white">
            <DatePicker
              selected={dueDate}
              onChange={(date) => {
                setDueDate(date);
                setShowDatePicker(false);
              }}
              inline
              minDate={new Date()}
              maxDate={new Date(new Date().setFullYear(new Date().getFullYear() + 2))
}
            />
          </div>
        )}
        <span className="dark:text-white">Priority :</span>
       <select className="border px-3 py-1 rounded text-sm bg-white dark:bg-gray-700 dark:text-white" 
       value={priority}
       onChange={(e) => setPriority(e.target.value)}
       >
         
            <option value="" disabled defaultValue={''} hidden> Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          
          
       </select>
       <span className="dark:text-white ">Daily Tasks 
          <input className="ml-1" type="checkbox" id="vehicle1" name="vehicle1" value="Bike"
          checked={isDaily} onChange={(e) => setIsDaily(e.target.checked)}>
          </input>
       </span>
        {/* <button className="border px-3 py-1 rounded text-sm dark:text-white">⏰ Reminders</button> */}
      </div>

      <div className="flex justify-end gap-4">
        <button
          onClick={handleOnCancel}
          className="px-4 py-2 bg-blue-300 rounded hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            // onTodoInfoChange(); // truyền về component cha
            
            onAdd(text, description, dueDate, priority, isDaily);
          }}
          className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-500"
        >
          Add task
        </button>
      </div>
    </div>
  );
};

export default AddTaskForm;
