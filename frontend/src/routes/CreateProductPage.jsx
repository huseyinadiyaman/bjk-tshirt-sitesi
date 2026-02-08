import Button from "react-bootstrap/Button";
import { Image } from "react-bootstrap";
import Form from "react-bootstrap/Form";

import NavBar from "../components/NavBar";

import "./ProductDetailsPage.css";
import axios from "axios";
import { useState } from "react";

function ProductDetailsPage() {
  const [productTitle, setProductTitle] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productSeller, setProductSeller] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImagePath, setProductImagePath] = useState("");


  const uploadImage = async (file) => {
    let formData = new FormData(); 
    formData.append('product_id', 1);
    formData.append('file', file);
    const result = await axios.post('http://127.0.0.1:8080/api/v1/images/', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }).then((res) => setProductImagePath(res.data));
    return result.data;
}

  const addProduct = () => {
    axios.post("http://127.0.0.1:8080/api/v1/products/create", {
      title: productTitle,
      category: productCategory,
      description: productDescription,
      seller: productSeller,
      price: productPrice,
      imagepath: productImagePath
    });
  };
  return (
    <div>
      <NavBar />

      <div className="product-details">
        <h1 className="product-title">Başlık</h1>
        <div className="product-title-form">
          <Form.Control
            type="text"
            id="product-title"
            onChange={(e) => setProductTitle(e.target.value)}
          />
        </div>
        <p className="product-category">Kategori</p>
        <Form.Control
          type="text"
          id="product-category"
          onChange={(e) => setProductCategory(e.target.value)}
        />

        {/*<Image className="product-image" src={URL.createObjectURL(productImagePath)} thumbnail />*/}
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Control type="file" onChange={(e) => uploadImage(e.target.files[0])} />
        </Form.Group>

        <p className="product-description">
          Açıklama:
        </p>
        <Form.Control
          type="text"
          id="product-description"
          onChange={(e) => setProductDescription(e.target.value)}
        />

        <p className="product-seller">Satıcı:</p>
        <Form.Control
          type="text"
          id="product-seller"
          onChange={(e) => setProductSeller(e.target.value)}
        />

        <h2 className="product-price">Fiyat:</h2>
        <Form.Control
          type="text"
          id="product-price"
          onChange={(e) => setProductPrice(e.target.value)}
        />

        <Button className="product-buy-button" onClick={addProduct}>
          Ekle
        </Button>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
