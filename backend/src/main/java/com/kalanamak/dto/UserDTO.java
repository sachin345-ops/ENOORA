package com.kalanamak.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserDTO {
    private Long id;
    private String email;
    private String fullName;
    private String role;
    private String phone;
    private Long points;
    private String membershipStatus;
    private Boolean isMember;
    private List<AddressDTO> addresses;
}
