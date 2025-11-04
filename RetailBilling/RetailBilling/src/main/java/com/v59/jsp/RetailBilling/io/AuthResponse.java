package com.v59.jsp.RetailBilling.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor

public class AuthResponse {
	private String email;
	private String token;
	private String role;
}
