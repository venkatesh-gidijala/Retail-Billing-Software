package com.v59.jsp.RetailBilling.io;

import java.sql.Timestamp;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
	private String userId;
	private String name;
	private String email;
	private String role;
	private Timestamp createdAtTimestamp;
	private Timestamp updatedAtTimestamp;
}
