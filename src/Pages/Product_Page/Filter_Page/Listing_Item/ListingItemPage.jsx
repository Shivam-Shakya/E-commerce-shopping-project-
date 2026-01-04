import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ListingItem } from "./ListingItem";
import "./Listing_Item.css";
import { useCart } from "../../../../context/CartContext";
import Size_Page from "../Size_Page/Size_Page";

const ListingItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const productId = Number(id);
  const product = ListingItem.flatMap((category) => category.children).find(
    (p) => Number(p.id) === productId
  );

  if (!product) {
    return <p>Product Not Found</p>;
  }

  return (
    <div style={{ maxWidth: 1100, margin: "24px auto", padding: 16 }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 12,border:'2px solid #555',padding:'6px 20px', borderRadius:'10px' }}>
        Back
      </button>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: ".2 2 420px", minWidth: 300 }}>
          <img
            src={product.image}
            alt={product.about}
            style={{ width: "100%", objectFit: "cover", borderRadius: 8 }}
          />
        </div>
        <div style={{ flex: "1 1 380px", minWidth: 300 }}>
          <h1 style={{ margin: "0 0 8px" }}>{product.about}</h1>
          <hr style={{ backgroundColor: "#888" }} />
          <p style={{margin: "10px 0px"}}>Availability: In stock</p>
          <p style={{ margin: "10px 0px" }}>
            <span>
              <strong
                style={{ fontSize: "22px", fontWeight: "600", color: "#000" }}
              >
                Price :{" "}
              </strong>
              <span
                style={{ textDecoration: "line-through", color: "#9CA3AF" }}
              >
                {product.price}
              </span>
            </span>
            <br />
          </p>
          <p style={{ margin: "10px 0px 20px" }}>
            <span>
              <strong
                style={{ fontSize: "22px", fontWeight: "600", color: "#000" }}
              >
                Mrp:{" "}
              </strong>
              <span style={{ color: "orange", fontWeight: 800 }}>
                {product.mrp}
              </span>
            </span>
          </p>
          <p>
            <Size_Page />
          </p>
          <div style={{ marginTop: 16 }}>
            <button
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "#111827",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                marginTop:'40px'
              }}
              onClick={() => addToCart(product)}
            >
              ADD TO CART - {product.mrp}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingItemPage;
