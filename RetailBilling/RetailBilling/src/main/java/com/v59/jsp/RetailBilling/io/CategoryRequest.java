package com.v59.jsp.RetailBilling.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CategoryRequest {
	
	private String imageUrl;
	private String name;
	private String description;
	private String bgColor;
	
}


