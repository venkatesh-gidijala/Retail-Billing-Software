package com.v59.jsp.RetailBilling.Repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.v59.jsp.RetailBilling.Entitys.ItemEntity;

public interface ItemRepo extends JpaRepository<ItemEntity, Long>{
	Optional<ItemEntity> findByItemid(String itemid);
	Integer countByCategoryId(Long id);
}
