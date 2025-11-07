package com.v59.jsp.RetailBilling.Service.Impl;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.Entitys.OrderEntity;
import com.v59.jsp.RetailBilling.Entitys.OrderItemsEntity;
import com.v59.jsp.RetailBilling.Repo.OrderEntityRepo;
import com.v59.jsp.RetailBilling.Repo.OrderItemsRepo;
import com.v59.jsp.RetailBilling.Service.Interfaces.OrderService;
import com.v59.jsp.RetailBilling.io.ItemResponse;
import com.v59.jsp.RetailBilling.io.OrderRequest;
import com.v59.jsp.RetailBilling.io.OrderResponse;
import com.v59.jsp.RetailBilling.io.PaymentDetails;
import com.v59.jsp.RetailBilling.io.PaymentMethod;
import com.v59.jsp.RetailBilling.io.PaymentVerificationRequest;

import lombok.RequiredArgsConstructor;

import com.v59.jsp.RetailBilling.io.OrderRequest.OrderItemRequest;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService{

	
	private final OrderEntityRepo orderEntityRepo;




	@Override
	public OrderResponse createOrder(OrderRequest data) {
		OrderEntity newOrder = convertToOrderEntity(data);
		PaymentDetails paymentDetails = new PaymentDetails();
		paymentDetails.setStatus(newOrder.getPaymentMethod() == PaymentMethod.CASH ? PaymentDetails.paymentStatus.COMPLETED: PaymentDetails.paymentStatus.PENDING);
		newOrder.setPaymentDetails(paymentDetails);
		
		List<OrderItemsEntity> orderItems= data.getCartItems().stream()
			.map(this::convertToOrderItemEntity)
			.collect(Collectors.toList());
		newOrder.setItems(orderItems);
			
		newOrder = orderEntityRepo.save(newOrder);
		return convertToOrderResponse(newOrder);
	}
	
	private OrderResponse convertToOrderResponse(OrderEntity newOrder) {
		return OrderResponse.builder()
				.orderId(newOrder.getOrderId())
				.customerName(newOrder.getCustomerName())
				.phonenumber(newOrder.getPhonenumber())
				.subtotal(newOrder.getSubtotal())
				.tax(newOrder.getTax())
				.grandtotal(newOrder.getGrandtotal())
				.createAt(newOrder.getCreatedAt())
				.paymentMethod(newOrder.getPaymentMethod())
				.items(newOrder.getItems().stream().map(this::convertToItemResponse).collect(Collectors.toList()))
				.paymentDetails(newOrder.getPaymentDetails())
				.build();
	}

	private OrderItemsEntity convertToOrderItemEntity(OrderItemRequest cartItems) {
		return OrderItemsEntity.builder()
				.itemId(cartItems.getItemId())
				.itemName(cartItems.getItemName())
				.price(cartItems.getPrice())
				.quantity(cartItems.getQuantity())
				.build();
		
	}

	private OrderEntity convertToOrderEntity(OrderRequest data) {
		return OrderEntity.builder()
				.customerName(data.getCustomerName())
				.phonenumber(data.getPhonenumber())
				.subtotal(data.getSubtotal())
				.tax(data.getTax())
				.grandtotal(data.getGrandtotal())
				.paymentMethod(PaymentMethod.valueOf(data.getPaymentMethod()))
				.build();
	}

	private OrderResponse.OrderItemResponse convertToItemResponse(OrderItemsEntity orderItemsEntity) {
		return OrderResponse.OrderItemResponse.builder()
				.itemId(orderItemsEntity.getItemId())
				.itemName(orderItemsEntity.getItemName())
				.price(orderItemsEntity.getPrice())
				.quantity(orderItemsEntity.getQuantity())
				.build();
	}
	
	@Override
	public List<OrderResponse> fetchAllOrders() {
		return orderEntityRepo.findAll().stream().map(this::convertToOrderResponse).collect(Collectors.toList());
	}

	@Override
	public void DeleteOrder(String orderId) {
		OrderEntity existingOrder = orderEntityRepo.findByOrderId(orderId).orElseThrow(()-> new RuntimeException("Order Not Found"));
		orderEntityRepo.delete(existingOrder);
				
	}

	@Override
    public OrderResponse verifyPayment(PaymentVerificationRequest request) {
        OrderEntity existingOrder = orderEntityRepo.findByOrderId(request.getOrderId())
                .orElseThrow(()->new RuntimeException("Order not found"));

        if(!verifyRazorpaySignature(request.getRazorpayOrderId(),
                request.getRazorpayPaymentId(),
                request.getRazorpaySignature())){
            throw new RuntimeException("Payment verification failed");
        }

        PaymentDetails paymentDetails = existingOrder.getPaymentDetails();
        paymentDetails.setRazorpayOrderId(request.getRazorpayOrderId());
        paymentDetails.setRazorpayPaymentId(request.getRazorpayPaymentId());
        paymentDetails.setRazorpaySignature(request.getRazorpaySignature());
        paymentDetails.setStatus(PaymentDetails.paymentStatus.COMPLETED);

        existingOrder = orderEntityRepo.save(existingOrder);
        return convertToOrderResponse(existingOrder);
    }
	
	  private boolean verifyRazorpaySignature(String razorpayOrderId, String razorpayPaymentId, String razorpaySignature) {
	        return true;
	    }

}
