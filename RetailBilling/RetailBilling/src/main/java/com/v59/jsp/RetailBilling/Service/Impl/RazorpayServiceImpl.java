package com.v59.jsp.RetailBilling.Service.Impl;

import java.sql.Date;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.v59.jsp.RetailBilling.Service.Interfaces.RazorPayServiceInterface;
import com.v59.jsp.RetailBilling.io.RazorpayorderResponse;

@Service
public class RazorpayServiceImpl implements RazorPayServiceInterface {

	@Value("${razor.test.key}")
	private String razorkey;
	@Value("${razor.key.secret}")
	private String razorSecretKey;
	
	@Override
	public RazorpayorderResponse createorder(Double Amount, String currency) throws RazorpayException {
		RazorpayClient razorpayClient = new RazorpayClient(razorkey,razorSecretKey);
		JSONObject orderrequest = new JSONObject();
		Integer amountInPaise = (int) Math.round(Amount * 100);
		orderrequest.put("amount", amountInPaise);
		orderrequest.put("currency",currency);
		orderrequest.put("receipt", "order_rcptid"+System.currentTimeMillis());
		orderrequest.put("payment_capture", 1);
		Order order = razorpayClient.orders.create(orderrequest);
		return convertToresponse(order);


	}

	private RazorpayorderResponse convertToresponse(Order order) {
	    return RazorpayorderResponse.builder()
	            .id(order.get("id").toString())
	            .entity(order.get("entity").toString())
	            .amount(order.get("amount").toString())
	            .currency(order.get("currency").toString())
	            .status(order.get("status").toString())
	            .created_at(order.get("created_at").toString()) 
	            .receipt(order.get("receipt").toString())
	            .build();
	}



}
