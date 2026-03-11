import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Trash2, Edit2, Search } from 'lucide-react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const data = await api.getProducts();
    setProducts(data);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await api.deleteProduct(id);
      fetchProducts();
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-page">
      <header className="page-header">
        <div className="search-bar">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="add-button" onClick={() => alert('Add functionalitiy would go here!')}>
          <Plus size={18} />
          Add Product
        </button>
      </header>

      <div className="table-container">
        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img src={product.image} alt={product.name} className="product-thumb" />
                  </td>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td className="actions">
                    <button className="edit-btn"><Edit2 size={16} /></button>
                    <button className="delete-btn" onClick={() => handleDelete(product.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-state">No products found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <style>{`
        .product-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .search-bar {
          position: relative;
          width: 300px;
        }

        .search-bar svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .search-bar input {
          width: 100%;
          padding: 10px 12px 10px 40px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 14px;
        }

        .add-button {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #6366f1;
          color: white;
          padding: 10px 16px;
          border-radius: 10px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .add-button:hover {
          background: #4f46e5;
        }

        .table-container {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          overflow: hidden;
        }

        .product-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .product-table th {
          background: #f8fafc;
          padding: 16px;
          font-size: 14px;
          font-weight: 600;
          color: #64748b;
          border-bottom: 1px solid #e2e8f0;
        }

        .product-table td {
          padding: 16px;
          border-bottom: 1px solid #e2e8f0;
          color: #1e293b;
          font-size: 14px;
        }

        .product-thumb {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          object-fit: cover;
          background: #f1f5f9;
        }

        .actions {
          display: flex;
          gap: 12px;
        }

        .actions button {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .edit-btn:hover { color: #6366f1; border-color: #6366f1; }
        .delete-btn:hover { color: #ef4444; border-color: #ef4444; }

        .loading-state, .empty-state {
          padding: 40px;
          text-align: center;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default ProductList;
