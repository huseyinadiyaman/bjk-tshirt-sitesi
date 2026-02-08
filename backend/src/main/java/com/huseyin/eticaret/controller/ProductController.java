package com.huseyin.eticaret.controller;

import com.huseyin.eticaret.model.Product;
import com.huseyin.eticaret.repository.ProductRepository;
import com.huseyin.eticaret.searchSpecification.ProductSpecification;
import com.huseyin.eticaret.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController {

    private final ProductService productService;
    private final ProductRepository productRepository;

    @Autowired
    public ProductController(ProductService productService, ProductRepository productRepository) {
        this.productService = productService;
        this.productRepository = productRepository;
    }

    @PostMapping("/create")
    public ResponseEntity<Object> createProduct(@RequestBody Product product) {
        productService.createProduct(product);

        return ResponseEntity.ok("created product");
    }

    @PostMapping("/createdummy")
    public ResponseEntity<Object> createDummyProduct() {
        productService.createDummyProduct();

        return ResponseEntity.ok("");
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getProduct(@PathVariable Long id) {
        Optional<Product> product = productService.getProduct(id);

        return ResponseEntity.ok().body(product);
    }

    @GetMapping("/all")
    public ResponseEntity<Object> getAllProducts() {

        List<Product> allProducts = productService.getAllProducts();
        return ResponseEntity.ok(allProducts);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Object> updateProduct(@PathVariable Long id) {

        return ResponseEntity.ok("update product");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deleteProduct(@PathVariable Long id) {

        productService.deleteProduct(id);

        return ResponseEntity.ok("delete product");
    }

    @GetMapping("/search")
    public Page<Product> searchProducts(@RequestParam(required = false) String title, @RequestParam(required = false) String category, Pageable pageable) {

        return productRepository.search(title, category, pageable);
    }

}
