package com.kalanamak.controller;

import com.kalanamak.domain.Product;
import com.kalanamak.domain.Review;
import com.kalanamak.domain.User;
import com.kalanamak.dto.ReviewDTO;
import com.kalanamak.repository.ProductRepository;
import com.kalanamak.repository.ReviewRepository;
import com.kalanamak.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/products/{productId}/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<ReviewDTO>> getProductReviews(@PathVariable Long productId) {
        List<Review> reviews = reviewRepository.findByProductIdAndIsApprovedTrue(productId);

        List<ReviewDTO> dtos = reviews.stream().map(this::mapToDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping
    public ResponseEntity<ReviewDTO> createReview(@PathVariable Long productId, @RequestBody ReviewDTO request) {
        String email = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                .getUsername();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (request.getRating() < 1 || request.getRating() > 5) {
            return ResponseEntity.badRequest().build();
        }

        Review review = new Review();
        review.setProduct(product);
        review.setUser(user);
        review.setUserName(user.getFullName());
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setIsApproved(true); // Auto-approve for now, adjust based on requirements

        Review savedReview = reviewRepository.save(review);
        return ResponseEntity.ok(mapToDTO(savedReview));
    }

    private ReviewDTO mapToDTO(Review review) {
        return ReviewDTO.builder()
                .id(review.getId())
                .productId(review.getProduct().getId())
                .userId(review.getUser().getId())
                .userName(review.getUserName())
                .rating(review.getRating())
                .comment(review.getComment())
                .isApproved(review.getIsApproved())
                .createdAt(review.getCreatedAt())
                .build();
    }
}
