package com.huseyin.eticaret.service;

import com.huseyin.eticaret.model.Product;
import com.huseyin.eticaret.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    @Autowired
    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public void createDummyProduct() {
        Product product = new Product(
                "title",
                "price",
                "desc",
                "seller",
                "category",
                "imagepath"
        );
        productRepository.save(product);
    }

    public void createProduct(Product product) {
        Product p = new Product(
                product.getTitle(),
                product.getPrice(),
                product.getDescription(),
                product.getSeller(),
                product.getCategory(),
                product.getImagepath()
        );

        productRepository.save(p);
    }

    public Optional<Product> getProduct(Long id) {
        return productRepository.findById(id);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}
