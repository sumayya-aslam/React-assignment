import React from 'react';

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 card-hover">
      <img src={product.image} alt={product.name} className="mx-auto h-32 object-cover" />
      <h2 className="mt-2 font-semibold text-lg text-center">{product.name}</h2>
      <p className="text-gray-500 text-center">${product.price}</p>
    </div>
  )
}

export default ProductCard;
