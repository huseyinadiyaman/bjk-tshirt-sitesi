package com.huseyin.eticaret.model;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "products")
@NoArgsConstructor
@Getter
@Setter
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String title;

    @Column
    private String price;

    @Column
    private String description;

    @Column
    private String seller;

    @Column
    private String category;

    @Column
    private String imagepath;

    public Product(String title, String price, String description, String seller, String category, String imagepath) {
        this.title = title;
        this.price = price;
        this.description = description;
        this.seller = seller;
        this.category = category;
        this.imagepath = imagepath;
    }

}
