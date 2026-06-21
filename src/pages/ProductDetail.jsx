import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../api/productApi";
import Header from "../components/Header";

export default function ProductDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then((res) => setProduct(res));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <>
      <Header />

      <div className="detail-page">
        <button className="back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="detail-container">
          <div className="detail-image-section">
            <img src={product.images[0]} className="detail-img" />

            <div className="detail-pagination">
              <button>← Previous</button>

              <button className="active">1</button>

              <button>2</button>

              <button>3</button>

              <button>4</button>

              <button>5</button>

              <button>Next →</button>
            </div>
          </div>

          <div className="detail-info">
            <h1>{product.title}</h1>

            <h2>${product.price}</h2>

            <div className="stars">
              ★★★★★
              <span>({product.rating})</span>
            </div>

            <div className="meta">
              <p>
                <b>Brand:</b> {product.brand}
              </p>

              <p>
                <b>Category:</b> {product.category}
              </p>
            </div>

            <hr />

            <h2>Description</h2>

            <p>{product.description}</p>

            <hr />

            <h2>Reviews</h2>

            <div className="review">
              <b>Emily</b>

              <span className="stars">★★★★★</span>

              <p>Excellent product with great quality. Highly recommended!</p>
            </div>

            <div className="review">
              <b>John</b>

              <span className="stars">★★★★★</span>

              <p>Very satisfied with the performance and features.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
