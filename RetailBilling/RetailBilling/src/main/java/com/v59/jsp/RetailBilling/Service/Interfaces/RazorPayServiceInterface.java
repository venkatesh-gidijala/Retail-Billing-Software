package com.v59.jsp.RetailBilling.Service.Interfaces;

import org.springframework.stereotype.Service;

import com.razorpay.RazorpayException;
import com.v59.jsp.RetailBilling.io.RazorpayorderResponse;

@Service
public interface RazorPayServiceInterface {
	
	public RazorpayorderResponse createorder(Double Amount,String currency) throws RazorpayException;

}
