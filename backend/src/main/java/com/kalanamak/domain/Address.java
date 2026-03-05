package com.kalanamak.domain;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Entity
@Table(name = "addresses")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Address {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String fullName;
    private String street;
    private String city;
    private String state;
    private String zipCode;
    private String phone;

    @Enumerated(EnumType.STRING)
    private AddressType type;

    public enum AddressType {
        SHIPPING, BILLING
    }
}
