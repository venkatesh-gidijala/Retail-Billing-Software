package com.v59.jsp.RetailBilling.Repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.v59.jsp.RetailBilling.Entitys.CategoryEntity;

public interface CategoryRepo extends JpaRepository<CategoryEntity, Long>{
	public Optional<CategoryEntity> findBycategoryId(String id);
}
