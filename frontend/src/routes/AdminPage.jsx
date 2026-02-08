import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Image, Pagination } from "react-bootstrap";

import NavBar from "../components/NavBar";
import PaginationBar from "../components/PaginationBar";

import iPhone from "../assets/iphone.jpg";
import kalem from "../assets/kalem.jpg";

import "./AdminPage.css";
import { useEffect, useState } from "react";
import axios from "axios";

function MainPage() {
  const [products, setProducts] = useState([]);

  const deleteProduct = async (id) => {
    axios
      .delete("http://127.0.0.1:8080/api/v1/products/" + id)
      .then((res) => setProducts(products.filter(product => product.id !== id)))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8080/api/v1/products/all")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);
  return (
    <div>
      <NavBar />
      {products && products.length != 0 && (
        <div className="cards-container">
          {products.map((product) => (
            <div key={product.id}>
              <a href={"/detay/" + product.id} key={product.id}>
                <Card className="card">
                  <Card.Img
                    className="card-image"
                    as={Image}
                    src={
                      "http://127.0.0.1:8080/api/v1/images/" +
                      product.id +
                      "/img"
                    }
                    fluid={true}
                    alt="Card image"
                  />
                  <Card.Body>
                    <Card.Title>
                      {product.title} (product_id: {product.id})
                    </Card.Title>
                    <Card.Text>{product.category}</Card.Text>
                    <Card.Text>{product.seller}</Card.Text>
                    <Card.Text>{product.description}</Card.Text>
                    <Card.Text>{product.price}</Card.Text>
                  </Card.Body>
                </Card>
              </a>
              <Button
                variant="primary"
                className="delete-button"
                onClick={() => {
                  deleteProduct(product.id);
                  console.log("asdfasdf");
                }}
              >
                Sil
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MainPage;
