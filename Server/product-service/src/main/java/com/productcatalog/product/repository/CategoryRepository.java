package com.productcatalog.product.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.productcatalog.product.entity.CategoryEntity;

public interface CategoryRepository extends JpaRepository<CategoryEntity, Long> {

}
