package com.productcatalog.product.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.productcatalog.product.dto.ApiResponse;
import com.productcatalog.product.dto.ProductCreateRequest;
import com.productcatalog.product.dto.ProductUpdateRequest;
import com.productcatalog.product.entity.ProductEntity;
import com.productcatalog.product.service.ProductService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProductEntity>>> getAll(
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String search) {
        List<ProductEntity> products = productService.getFilteredProducts(categoryId, search);
        return ResponseEntity.ok(
                new ApiResponse<>(true, "Products fetched successfully", products));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductEntity>> getById(@PathVariable Long id) {
        return productService.getProductById(id)
                .map(product -> ResponseEntity.ok(new ApiResponse<>(true, "Product fetched successfully", product)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(new ApiResponse<>(false, "Product not found", null)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProductEntity>> create(@Valid @RequestBody ProductCreateRequest request) {
        ProductEntity product = ProductEntity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .categoryId(request.getCategoryId())
                .build();
        ProductEntity saved = productService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(true, "Product created successfully", saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductEntity>> update(@PathVariable Long id,
            @RequestBody ProductUpdateRequest request) {
        System.out.println("Updating product with ID: " + request.toString());
        ProductEntity product = ProductEntity.builder()
                .id(id)
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .categoryId(request.getCategoryId())
                .build();
        ProductEntity updated = productService.updateProduct(id, product);
        return ResponseEntity.ok(new ApiResponse<>(true, "Product updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        try {
            productService.deleteProduct(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Product deleted successfully", null));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse<>(false, "Product not found", null));
        }
    }

}
