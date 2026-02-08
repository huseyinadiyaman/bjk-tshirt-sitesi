import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Image, Pagination } from "react-bootstrap";

import NavBar from "../components/NavBar";

import "./MainPage.css";
import { useEffect, useState } from "react";
import axios from "axios";

function MainPage() {
  const [products, setProducts] = useState([]);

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
            <a href={"/detay/" + product.id} key={product.id}>
              <Card className="card">
                <Card.Img
                  className="card-image"
                  as={Image}
                  src={
                    "http://127.0.0.1:8080/api/v1/images/" + product.id + "/img"
                  }
                  fluid={true}
                  alt="Card image"
                />
                <Card.Body>
                  <Card.Title>
                    {product.title}
                  </Card.Title>
                  <Card.Text>{product.category}</Card.Text>
                  <Card.Text>{product.seller}</Card.Text>
                  <Card.Text>{product.description}</Card.Text>
                  <Button variant="primary">{product.price}</Button>
                </Card.Body>
              </Card>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default MainPage;
