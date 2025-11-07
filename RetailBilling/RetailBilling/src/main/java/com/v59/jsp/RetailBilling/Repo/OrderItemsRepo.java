package com.v59.jsp.RetailBilling.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.v59.jsp.RetailBilling.Entitys.OrderItemsEntity;


public interface OrderItemsRepo extends JpaRepository<OrderItemsEntity, Long>{

}
