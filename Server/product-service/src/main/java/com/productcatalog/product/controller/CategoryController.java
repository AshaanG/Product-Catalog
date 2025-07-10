package com.productcatalog.product.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.productcatalog.product.dto.ApiResponse;
import com.productcatalog.product.dto.CategoryRequest;
import com.productcatalog.product.entity.CategoryEntity;
import com.productcatalog.product.service.CategoryService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoryEntity>>> getAll() {
        List<CategoryEntity> categories = categoryService.getAllCategories();
        return ResponseEntity.ok(
                new ApiResponse<>(true, "Categories fetched successfully", categories));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoryEntity>> getById(@PathVariable Long id) {
        return categoryService.getCategoryById(id)
                .map(cat -> ResponseEntity.ok(new ApiResponse<>(true, "Category fetched successfully", cat)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(new ApiResponse<>(false, "Category not found", null)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CategoryEntity>> create(@Valid @RequestBody CategoryRequest request) {
        CategoryEntity category = CategoryEntity.builder()
                .name(request.getName())
                .build();
        CategoryEntity saved = categoryService.createCategory(category);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(true, "Category created successfully", saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoryEntity>> update(@PathVariable Long id,
            @Valid @RequestBody CategoryRequest request) {
        CategoryEntity category = CategoryEntity.builder()
                    .id(id)
                    .name(request.getName())
                    .build();
            CategoryEntity updated = categoryService.updateCategory(id, category);
            return ResponseEntity.ok(new ApiResponse<>(true, "Category updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        categoryService.deleteCategory(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Category deleted successfully", null));
    }
}
