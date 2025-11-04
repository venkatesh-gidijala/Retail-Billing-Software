package com.v59.jsp.RetailBilling.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ItemRequest {
	private String itemName;
	private String description;
	private Integer price;
	private String categoryId;
	private String imgUrl;
}
