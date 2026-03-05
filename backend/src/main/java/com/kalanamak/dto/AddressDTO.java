package com.kalanamak.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AddressDTO {
    private String fullName;
    private String street;
    private String city;
    private String state;
    private String zipCode;
    private String phone;
}
