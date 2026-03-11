import React from 'react';

const TodoFilter = ({ currentFilter, setFilter, activeCount, onClearCompleted }) => {
  return (
    <div className="todo-footer">
      <span className="items-left">{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>
      
      <div className="filters">
        <button 
          className={currentFilter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={currentFilter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button 
          className={currentFilter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear Completed
      </button>
    </div>
  );
};

export default TodoFilter;
