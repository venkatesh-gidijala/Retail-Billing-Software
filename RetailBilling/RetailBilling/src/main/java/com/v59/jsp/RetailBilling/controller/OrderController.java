package com.v59.jsp.RetailBilling.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.v59.jsp.RetailBilling.Service.Impl.OrderServiceImpl;
import com.v59.jsp.RetailBilling.io.OrderRequest;
import com.v59.jsp.RetailBilling.io.OrderResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/order")
@RequiredArgsConstructor
public class OrderController {
	private final OrderServiceImpl orderServiceImpl;
	
	@PostMapping
	@ResponseStatus(HttpStatus.ACCEPTED)
	public OrderResponse createOrder(@RequestBody OrderRequest data) {
		return orderServiceImpl.createOrder(data);
	}
	
	@GetMapping
	public List<OrderResponse> fetchOrders(){
		return orderServiceImpl.fetchAllOrders();
	}
	
	@DeleteMapping("/{OrderId}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void deleteOrder(@PathVariable String OrderId) {
		orderServiceImpl.DeleteOrder(OrderId);
	}
}
