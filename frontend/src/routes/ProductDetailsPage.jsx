import Button from "react-bootstrap/Button";
import { Image } from "react-bootstrap";

import NavBar from "../components/NavBar";

import "./ProductDetailsPage.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function ProductDetailsPage() {
  const { id } = useParams();
  const [productDetails, setProductDetails] = useState(null);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8080/api/v1/products/" + id)
      .then((res) => setProductDetails(res.data))
      .catch((err) => console.log(err));
    console.log("sdasaasdfasdf");
  }, []);

  return (
    <div>
      <NavBar />

      <div className="product-details">
        <h1 className="product-title">{productDetails && productDetails.title}</h1>
        <p className="product-category">{productDetails && productDetails.category}</p>
        <Image className="product-image" src={"http://127.0.0.1:8080/api/v1/images/" + (productDetails && productDetails.id) + "/img"} thumbnail />
        <p className="product-description">
          {productDetails && productDetails.description}
        </p>
        <h2 className="product-price">{productDetails && productDetails.price}</h2>
        <Button className="product-buy-button">Satın Al</Button>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
