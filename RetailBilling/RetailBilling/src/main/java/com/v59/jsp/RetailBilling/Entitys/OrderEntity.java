package com.v59.jsp.RetailBilling.Entitys;

import java.security.PrivateKey;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.v59.jsp.RetailBilling.io.PaymentDetails;
import com.v59.jsp.RetailBilling.io.PaymentMethod;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
@Table(name="Order_entity")
public class OrderEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String orderId;
	private String customerName;
	private String phonenumber;
	private String subtotal;
	private String tax;
	private String grandtotal;
	private LocalDateTime createdAt;
	
	@OneToMany(cascade = CascadeType.ALL ,orphanRemoval = true)
	@JoinColumn(name = "order_id")
	private List<OrderItemsEntity> items = new ArrayList<>(); 
	
	@Embedded
	private PaymentDetails paymentDetails;
	
	@Enumerated(EnumType.STRING)
	private PaymentMethod paymentMethod; 
	
	@PrePersist 
	protected void oncreated() {
		this.orderId = "ORD"+ System.currentTimeMillis();
		this.createdAt = LocalDateTime.now();
		
	}
}
