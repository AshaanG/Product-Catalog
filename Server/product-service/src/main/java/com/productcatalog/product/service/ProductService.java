package com.productcatalog.product.service;

import java.util.List;
import java.util.Optional;

import com.productcatalog.product.entity.ProductEntity;

public interface ProductService {
    List<ProductEntity> getAllProducts();

    List<ProductEntity> getFilteredProducts(Integer categoryId, String search);

    Optional<ProductEntity> getProductById(Long id);

    ProductEntity createProduct(ProductEntity product);

    ProductEntity updateProduct(Long id, ProductEntity product);

    void deleteProduct(Long id);
}