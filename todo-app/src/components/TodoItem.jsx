import React from 'react';
import { Check, Trash2, Square } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button 
        className="toggle-button" 
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "Mark as uncompleted" : "Mark as completed"}
      >
        {todo.completed ? (
          <div className="checkbox checked">
            <Check size={16} />
          </div>
        ) : (
          <div className="checkbox" />
        )}
      </button>
      
      <span className="todo-text">{todo.text}</span>
      
      <button 
        className="delete-button" 
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
};

export default TodoItem;
