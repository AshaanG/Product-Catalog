package com.productcatalog.product.service;

import java.util.List;
import java.util.Optional;

import com.productcatalog.product.entity.CategoryEntity;

public interface CategoryService {
    List<CategoryEntity> getAllCategories();
    Optional<CategoryEntity> getCategoryById(Long id);
    CategoryEntity createCategory(CategoryEntity category);
    CategoryEntity updateCategory(Long id, CategoryEntity category);
    void deleteCategory(Long id);
}
