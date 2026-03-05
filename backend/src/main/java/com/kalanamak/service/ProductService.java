package com.kalanamak.service;

import com.kalanamak.domain.Product;
import com.kalanamak.dto.ProductDTO;
import com.kalanamak.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.kalanamak.domain.Review;
import com.kalanamak.dto.ReviewDTO;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository repository;

    public List<ProductDTO> getAllActiveProducts() {
        return repository.findByIsActiveTrue().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ProductDTO getProduct(Long id) {
        return repository.findById(id)
                .map(this::mapToDTO)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    // Admin methods
    public List<ProductDTO> getAllProducts() {
        return repository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ProductDTO createProduct(ProductDTO dto) {
        Product product = mapToEntity(dto);
        return mapToDTO(repository.save(product));
    }

    public ProductDTO updateProduct(Long id, ProductDTO dto) {
        Product product = repository.findById(id).orElseThrow();
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setDiscountPrice(dto.getDiscountPrice());
        product.setStock(dto.getStock());
        product.setIsActive(dto.getIsActive());
        product.setImageUrl(dto.getImageUrl());
        return mapToDTO(repository.save(product));
    }

    public ProductDTO updateStock(Long id, Integer stock) {
        Product product = repository.findById(id).orElseThrow();
        product.setStock(stock);
        return mapToDTO(repository.save(product));
    }

    private ProductDTO mapToDTO(Product product) {
        List<ReviewDTO> reviewDTOs = null;
        Double averageRating = 0.0;
        Integer totalReviews = 0;

        if (product.getReviews() != null && !product.getReviews().isEmpty()) {
            List<Review> approvedReviews = product.getReviews().stream()
                    .filter(r -> Boolean.TRUE.equals(r.getIsApproved()))
                    .collect(Collectors.toList());

            reviewDTOs = approvedReviews.stream()
                    .map(r -> ReviewDTO.builder()
                            .id(r.getId())
                            .productId(r.getProduct().getId())
                            .userId(r.getUser().getId())
                            .userName(r.getUserName())
                            .rating(r.getRating())
                            .comment(r.getComment())
                            .isApproved(r.getIsApproved())
                            .createdAt(r.getCreatedAt())
                            .build())
                    .collect(Collectors.toList());

            totalReviews = approvedReviews.size();
            if (totalReviews > 0) {
                averageRating = approvedReviews.stream()
                        .mapToInt(Review::getRating)
                        .average()
                        .orElse(0.0);
                averageRating = Math.round(averageRating * 10.0) / 10.0; // round to 1 decimal
            }
        }

        return ProductDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .discountPrice(product.getDiscountPrice())
                .stock(product.getStock())
                .sku(product.getSku())
                .packSize(product.getPackSize())
                .origin(product.getOrigin())
                .nutritionInfo(product.getNutritionInfo())
                .isActive(product.getIsActive())
                .imageUrl(product.getImageUrl())
                .reviews(reviewDTOs)
                .averageRating(averageRating)
                .totalReviews(totalReviews)
                .build();
    }

    private Product mapToEntity(ProductDTO dto) {
        return Product.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .price(dto.getPrice())
                .stock(dto.getStock())
                .sku(dto.getSku())
                .imageUrl(dto.getImageUrl())
                .build();
    }
}
