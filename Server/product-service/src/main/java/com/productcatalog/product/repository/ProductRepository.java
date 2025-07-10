package com.productcatalog.product.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.productcatalog.product.entity.ProductEntity;

public interface ProductRepository extends JpaRepository<ProductEntity, Long> {
    List<ProductEntity> findByCategoryId(Integer categoryId);

    List<ProductEntity> findByNameContainingIgnoreCase(String name);

    List<ProductEntity> findByCategoryIdAndNameContainingIgnoreCase(Integer categoryId, String name);
}