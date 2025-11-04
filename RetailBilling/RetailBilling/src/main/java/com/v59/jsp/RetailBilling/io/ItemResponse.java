package com.v59.jsp.RetailBilling.io;


import java.sql.Timestamp;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ItemResponse {
	private String itemid;
	private String itemName;
	private String description;
	private Integer price;
	private String imgUrl;
	private String categoryId;
	private String categoryName;
	private Timestamp createdAt;
	private Timestamp updatedAt;
}
