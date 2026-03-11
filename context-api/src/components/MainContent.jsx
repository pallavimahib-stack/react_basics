import React from 'react';

const MainContent = () => {
  return (
    <main className="main-content">
      <section className="hero">
        <h2>Unleash Your Creativity</h2>
        <p>Experience seamless theme switching with React Context API. A beautiful abstraction for global state management.</p>
        <button className="cta-button">Explore Features</button>
      </section>

      <section className="features-grid">
        <div className="card">
          <div className="card-icon">🚀</div>
          <h3>Performance</h3>
          <p>Optimized re-renders ensure your app remains lightning fast, even with complex context structures.</p>
        </div>
        <div className="card">
          <div className="card-icon">🎨</div>
          <h3>Theming</h3>
          <p>Easily manage light, dark, and custom themes across your entire application with a central provider.</p>
        </div>
        <div className="card">
          <div className="card-icon">🧩</div>
          <h3>Modularity</h3>
          <p>Decouple your components from direct state management, increasing reusability and maintainability.</p>
        </div>
      </section>
    </main>
  );
};

export default MainContent;
