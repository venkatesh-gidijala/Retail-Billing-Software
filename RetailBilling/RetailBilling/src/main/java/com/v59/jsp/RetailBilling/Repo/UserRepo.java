package com.v59.jsp.RetailBilling.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.v59.jsp.RetailBilling.Entitys.UserEntity;
import java.util.Optional;

public interface UserRepo extends JpaRepository<UserEntity, Long>{
	Optional<UserEntity> findByEmail(String Email);
	Optional<UserEntity> findByUserId(String UserId);
}
