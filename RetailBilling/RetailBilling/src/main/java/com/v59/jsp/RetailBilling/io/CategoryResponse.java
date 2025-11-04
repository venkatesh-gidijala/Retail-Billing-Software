package com.v59.jsp.RetailBilling.io;

import java.sql.Timestamp;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor

public class CategoryResponse {
		
	private String categoryId;
	private String imageUrl;
	private String name;
	private String description;
	private String bgColor;
	private Integer items;
	private Timestamp createdATimestamp;
	private Timestamp updatedATimestamp;

}
