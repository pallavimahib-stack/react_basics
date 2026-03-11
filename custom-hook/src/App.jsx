import { useToggle } from './hooks/useToggle';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [isToggled, toggle] = useToggle(false);
  const [name, setName] = useLocalStorage('user-name', '');

  return (
    <div className="container">
      <header className="header">
        <h1>Custom Hooks</h1>
        <p style={{ color: '#94a3b8' }}>Demonstrating <code>useToggle</code> and <code>useLocalStorage</code></p>
      </header>

      {/* useToggle Section */}
      <section className="card">
        <h2>useToggle</h2>
        <div className="control-group">
          <p>This hook manages a simple boolean state with a toggle function.</p>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button onClick={toggle}>Toggle Status</button>
            <span className={`toggle-status ${isToggled ? 'status-on' : 'status-off'}`}>
              {isToggled ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </div>
          {isToggled && (
            <div className="preview" style={{ animation: 'fadeIn 0.5s' }}>
              ✨ The component is revealed!
            </div>
          )}
        </div>
      </section>

      {/* useLocalStorage Section */}
      <section className="card">
        <h2>useLocalStorage</h2>
        <div className="control-group">
          <p>This hook persists your data in <code>localStorage</code> so it survives page refreshes.</p>
          <input
            type="text"
            placeholder="Type your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="preview">
            <span>Stored Value:</span> <strong>{name || '(empty)'}</strong>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            💡 Try typing something and refresh the page!
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
