package com.huseyin.eticaret.repository;

import com.huseyin.eticaret.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long>, PagingAndSortingRepository<Product, Long> {
    //@Query("SELECT p FROM Product p WHERE lower(p.title) LIKE lower(concat('%', :title,'%')) AND lower(p.category) = lower(:category)")
    //@Query("SELECT p FROM Product p WHERE (:title is null or lower(p.title) LIKE lower(concat('%', :title,'%'))) and (:category is null or lower(p.category) = lower(:category))")
    @Query("SELECT p FROM Product p WHERE (:title is null or lower(p.title) LIKE lower(concat('%', :title,'%'))) and (:category is null or lower(p.category) LIKE lower(concat('%', :category,'%')))")
    Page<Product> search(@Param("title") String title, @Param("category") String category, Pageable pageable);

}
