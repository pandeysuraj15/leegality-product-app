import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.thumbnail} />

      <h4>{product.title}</h4>

      <div>
        <b>${product.price}</b>

        <span className="rating">{"★★★★★"}</span>

        <span>({product.rating})</span>
      </div>
    </div>
  );
}
