package com.v59.jsp.RetailBilling.io;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DashBoardResponse {
	private Double totalsales;
	private Long totalOrderCount;
	private List<OrderResponse> recentOrders;
}
