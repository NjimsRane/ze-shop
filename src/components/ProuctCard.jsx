function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4  bg-opacity-10">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-green-100 font-bold">{product.price} FCFA</p>
        <button className="mt-2 bg-green-50 text-white px-4 py-2 rounded hover:bg-african-gold transition">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
