import React from 'react';

const ItemList = ({ items }) => {
  if (items.length === 0) {
    return <div className="status-container">No items to display.</div>;
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <div key={item.id} className="item-card">
          <span className="item-id">Post #{item.id}</span>
          <h2 className="item-title">{item.title}</h2>
          <p className="item-body">{item.body}</p>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
