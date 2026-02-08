package com.huseyin.eticaret.searchSpecification;

import com.huseyin.eticaret.model.Product;
import org.springframework.data.jpa.domain.Specification;

public class ProductSpecification {

    public static Specification<Product> titleContains(String title) {
        return (root, query, cb) -> cb.like(root.get("title"), "%" + title + "%");
    }

    //public static Specification<Product> categoryIs(String category) {
    //    return (root, query, cb) -> cb.equal(root.get("category"), category);
    //}
}
