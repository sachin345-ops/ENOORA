package com.kalanamak.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductDTO {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private Integer stock;
    private String sku;
    private String packSize;
    private String origin;
    private String nutritionInfo;
    private Boolean isActive;
    private String imageUrl;
    private List<String> images;

    // Reviews
    private List<ReviewDTO> reviews;
    private Double averageRating;
    private Integer totalReviews;
}
