package com.productcatalog.product.service.impl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.productcatalog.product.entity.ProductEntity;
import com.productcatalog.product.repository.ProductRepository;
import com.productcatalog.product.service.ProductService;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    public List<ProductEntity> getFilteredProducts(Integer categoryId, String search) {
        if (categoryId != null && search != null) {
            return productRepository.findByCategoryIdAndNameContainingIgnoreCase(categoryId, search);
        } else if (categoryId != null) {
            return productRepository.findByCategoryId(categoryId);
        } else if (search != null) {
            return productRepository.findByNameContainingIgnoreCase(search);
        } else {
            return productRepository.findAll();
        }
    }

    @Override
    public List<ProductEntity> getAllProducts() {
        return productRepository.findAll();
    }

    @Override
    public Optional<ProductEntity> getProductById(Long id) {
        return productRepository.findById(id);
    }

    @Override
    public ProductEntity createProduct(ProductEntity product) {
        return productRepository.save(product);
    }

    @Override
    public ProductEntity updateProduct(Long id, ProductEntity updated) {
        ProductEntity existing = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found"));
        if (updated.getName() != null)
            existing.setName(updated.getName());
        if (updated.getDescription() != null)
            existing.setDescription(updated.getDescription());
        if (updated.getPrice() != null)
            existing.setPrice(updated.getPrice());
        if (updated.getCategoryId() != null)
            existing.setCategoryId(updated.getCategoryId());
        return productRepository.save(existing);
    }

    @Override
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}
