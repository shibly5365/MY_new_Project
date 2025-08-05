import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ShowProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);

  useEffect(() => {
    // Fetch the selected product
    fetch(`http://localhost:3001/Product/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);

        // Fetch similar products
        fetch(`http://localhost:3001/Product?category=${data.category}`)
          .then(res => res.json())
          .then(similar => {
            const filtered = similar.filter(p => p.id !== data.id);
            setSimilarProducts(filtered);
          });
      });
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>

      <h2>Similar Products</h2>
      {similarProducts.map(item => (
        <div key={item.id}>
          <h4>{item.name}</h4>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ShowProduct;
