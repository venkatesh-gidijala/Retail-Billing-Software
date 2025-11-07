package com.v59.jsp.RetailBilling.controller;

import java.awt.image.RasterFormatException;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.razorpay.RazorpayException;
import com.v59.jsp.RetailBilling.Service.Impl.OrderServiceImpl;
import com.v59.jsp.RetailBilling.Service.Impl.RazorpayServiceImpl;
import com.v59.jsp.RetailBilling.Service.Interfaces.OrderService;
import com.v59.jsp.RetailBilling.io.OrderResponse;
import com.v59.jsp.RetailBilling.io.PaymentRequest;
import com.v59.jsp.RetailBilling.io.PaymentVerificationRequest;
import com.v59.jsp.RetailBilling.io.RazorpayorderResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/payment")
@RequiredArgsConstructor
public class PaymentController {
	private final RazorpayServiceImpl razorpayServiceImpl;
	private final OrderServiceImpl orderServiceImpl;
	
	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public RazorpayorderResponse createRazorpayorder(@RequestBody PaymentRequest data) throws RazorpayException{
		return razorpayServiceImpl.createorder(data.getAmount(), data.getCurrency());
	}
	
	 @PostMapping("/verify")
	    public OrderResponse verifyPayment(@RequestBody PaymentVerificationRequest request){
	        return orderServiceImpl.verifyPayment(request);
	 }
		
}
