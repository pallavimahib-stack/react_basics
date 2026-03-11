import { useState } from 'react';
import Modal from './components/Modal';
import ConfirmModal from './components/ConfirmModal';
import './App.css';

function App() {
  const [isSimpleOpen, setIsSimpleOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [items, setItems] = useState(['Product A', 'Product B', 'Product C']);

  const handleDelete = (itemToDelete: string) => {
    setItems(items.filter(item => item !== itemToDelete));
    console.log(`Deleted: ${itemToDelete}`);
  };

  return (
    <div className="App">
      <h1>Reusable Modal Demo</h1>
      
      <div className="card">
        <h3>Simple Content Modal</h3>
        <button onClick={() => setIsSimpleOpen(true)}>
          Open Full Composition Modal
        </button>

        <Modal 
          isOpen={isSimpleOpen} 
          onClose={() => setIsSimpleOpen(false)} 
          title="Terms of Service"
        >
          <div style={{ textAlign: 'left', maxHeight: '300px', overflowY: 'auto' }}>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
            <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
          <div style={{ marginTop: '1rem', textAlign: 'right' }}>
            <button onClick={() => setIsSimpleOpen(false)}>I Understand</button>
          </div>
        </Modal>
      </div>

      <div className="card">
        <h3>Specialized Modal (Confirm)</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {items.map(item => (
            <div key={item} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '300px', padding: '0.5rem', border: '1px solid #eee', borderRadius: '8px' }}>
              <span>{item}</span>
              <button 
                onClick={() => setIsConfirmOpen(true)}
                style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
              >
                Delete
              </button>
              
              <ConfirmModal
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={() => handleDelete(item)}
                title="Delete Confirmation"
                message={`Are you sure you want to delete ${item}? This action cannot be undone.`}
                confirmLabel="Delete"
                variant="danger"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
