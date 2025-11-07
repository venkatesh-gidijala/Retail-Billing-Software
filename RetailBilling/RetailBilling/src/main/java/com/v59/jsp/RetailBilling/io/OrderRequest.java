package com.v59.jsp.RetailBilling.io;

import java.util.List;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderRequest {
	private String customerName;
	private String phonenumber;
	private List<OrderItemRequest> cartItems;
	private String subtotal;
	private String tax;
	private String grandtotal;
	private String paymentMethod;

	@Data
	@Builder
	@AllArgsConstructor
	@NoArgsConstructor
	public static class OrderItemRequest{
		private String itemId;
		private String itemName;
		private String price;
		private String quantity;
		
	}
}
