package com.v59.jsp.RetailBilling.Repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.v59.jsp.RetailBilling.Entitys.OrderEntity;

public interface OrderEntityRepo extends JpaRepository<OrderEntity, Long>{

	Optional<OrderEntity> findByOrderId(String orderId);
	List<OrderEntity> findAllByOrderByCreatedAtDesc();

}
