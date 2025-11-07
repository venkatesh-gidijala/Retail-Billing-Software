package com.v59.jsp.RetailBilling.io;

import java.time.LocalDateTime;
import java.util.List;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {
	private String orderId;
	private String customerName;
	private String phonenumber;
	private List<OrderItemResponse> items;
	private String subtotal;
	private String tax;
	private String grandtotal;
	private PaymentMethod paymentMethod;
	private LocalDateTime createAt;
	private PaymentDetails paymentDetails;

	@Data
	@Builder
	@AllArgsConstructor
	@NoArgsConstructor
	public static class OrderItemResponse{
		private String itemId;
		private String itemName;
		private String price;
		private String quantity;
		
	}
}
