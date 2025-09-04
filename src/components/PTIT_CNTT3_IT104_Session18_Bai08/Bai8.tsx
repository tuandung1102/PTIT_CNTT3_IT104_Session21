import React, { useReducer, useEffect } from 'react';

interface State {
  tasks: string[];
}

type Action =
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'DELETE_TASK'; payload: number };

const initialState: State = {
  tasks: JSON.parse(localStorage.getItem('tasks') || '[]') || ['Quét nhà', 'Giặt quần áo', 'Code']
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((_, index) => index !== action.payload) };
    default:
      return state;
  }
};

export default function Bai8() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(state.tasks));
  }, [state.tasks]);

  const handleAddTask = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const target = event.target as HTMLInputElement;
    if (event.key === 'Enter' && target.value) {
      dispatch({ type: 'ADD_TASK', payload: target.value });
      target.value = '';
    }
  };

  const handleDeleteTask = (index: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
      dispatch({ type: 'DELETE_TASK', payload: index });
    }
  };

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Nhập tên công việc"
          onKeyPress={handleAddTask}
        />
      </div>
      {state.tasks.map((task, index) => (
        <div key={index}>
          {task}
          <button onClick={() => handleDeleteTask(index)}>Xóa</button>
        </div>
      ))}
    </div>
  );
}