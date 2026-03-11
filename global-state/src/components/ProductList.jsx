import { products } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductList() {
  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
