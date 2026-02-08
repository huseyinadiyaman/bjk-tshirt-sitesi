import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Form, Image, Pagination } from "react-bootstrap";

import NavBar from "../components/NavBar";

import "./SearchPage.css";
import { useEffect, useState } from "react";
import axios from "axios";

function SearchPage() {
  const [searchTitle, setSearchTitle] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchResponse, setSearchResponse] = useState();
  const [pageNumber, setPageNumber] = useState(0);

  const handleSearch = (page = 0) => {
    const searchTitleParameter = searchTitle ? "&title=" + searchTitle : "";
    const searchCategoryParameter = searchCategory
      ? "&category=" + searchCategory
      : "";

    console.log(page);

    axios
      .get(
        "http://127.0.0.1:8080/api/v1/products/search?" +
          searchTitleParameter +
          searchCategoryParameter +
          "&size=8&page=" +
          page
      )
      .then((res) => {
        setSearchResponse(res.data);
      })
      .catch((err) => console.log(err));
  };


  const handlePageChange = (page) => {
    handleSearch(page);
    setPageNumber(page);
  };

  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div>
      <NavBar />
      <div className="search-bar-container">
        <div className="search-bar">
          <div className="search-bar-form">
            <Form.Control
              type="text"
              id="search-text"
              aria-describedby="search-text"
              placeholder="Kategori"
              onChange={(e) => setSearchCategory(e.target.value)}
              //defaultValue=""
            />
          </div>
          <div className="search-bar-form">
            <Form.Control
              type="text"
              id="search-text"
              aria-describedby="search-text"
              placeholder="Başlık"
              onChange={(e) => setSearchTitle(e.target.value)}
              //defaultValue=""
            />
          </div>
          <div className="search-bar-button">
            <Button variant="primary" onClick={() => handleSearch(0)}>
              Ara
            </Button>{" "}
          </div>
        </div>
      </div>
      {searchResponse &&
        searchResponse.content &&
        searchResponse.content.length != 0 && (
          <div className="cards-container">
            {searchResponse.content.map((product) => (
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
      {searchResponse &&
        searchResponse.content &&
        searchResponse.content.length != 0 && (
      <div className="pagination-bar-container">
        <Pagination>
          {Array.from({ length: searchResponse.totalPages }, (_, i) => (
            <Pagination.Item
              key={i}
              active={i === pageNumber}
              onClick={() => handlePageChange(i)}
            >
              {i + 1}
            </Pagination.Item>
          ))}
        </Pagination>
      </div>)}
    </div>
  );
}

export default SearchPage;
