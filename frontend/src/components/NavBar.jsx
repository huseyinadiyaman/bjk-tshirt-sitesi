import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import DropdownButton from "react-bootstrap/DropdownButton";
import Dropdown from "react-bootstrap/Dropdown";

import "./NavBar.css";


function NavBar() {
  return (
    <Navbar expand="lg" className="navbar bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand className="navbar-title" href="#">
          Shopistic
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll" className="navbar-scroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            <Nav.Link href="/anasayfa">Anasayfa</Nav.Link>
            <Nav.Link href="/arama">Ara</Nav.Link>
            <Nav.Link href="/yeni">Ürün Ekle</Nav.Link>
            <Nav.Link href="/admin">Admin</Nav.Link>
          </Nav>

          {/*window.location.pathname !== "/arama" && (
            <Form className="d-flex">
              <DropdownButton
                className="search-filter-dropdown"
                title="Search By"
                id="bg-nested-dropdown"
              >
                <Dropdown.Item eventKey="1">By Product Name</Dropdown.Item>
                <Dropdown.Item eventKey="2">By Category</Dropdown.Item>
              </DropdownButton>
              <Form.Control
                type="search"
                placeholder="Search"
                className="navbar-searchbar me-2"
                aria-label="Search"
              />
              <Button
                className="navbar-search-button"
                variant="outline-success"
              >
                Search
              </Button>
            </Form>
          )*/}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
