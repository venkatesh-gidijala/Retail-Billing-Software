package com.v59.jsp.RetailBilling.Service.Interfaces;

import java.util.List;

import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.io.OrderRequest;
import com.v59.jsp.RetailBilling.io.OrderResponse;
import com.v59.jsp.RetailBilling.io.PaymentVerificationRequest;

@Service
public interface OrderService {
	public OrderResponse createOrder(OrderRequest data);
	public List<OrderResponse> fetchAllOrders();
	public void DeleteOrder(String orderId);
	public OrderResponse verifyPayment(PaymentVerificationRequest request);

}
