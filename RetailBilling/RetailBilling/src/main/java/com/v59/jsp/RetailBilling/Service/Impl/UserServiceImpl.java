package com.v59.jsp.RetailBilling.Service.Impl;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collector;
import java.util.stream.Collectors;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.Entitys.UserEntity;
import com.v59.jsp.RetailBilling.Repo.UserRepo;
import com.v59.jsp.RetailBilling.Service.Interfaces.UserServiceInterface;
import com.v59.jsp.RetailBilling.io.UserRequest;
import com.v59.jsp.RetailBilling.io.UserResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserServiceInterface{

	private final UserRepo userRepo;
	private final PasswordEncoder passwordEncoder;
	
	@Override
	public UserResponse Createuser(UserRequest user) {
		UserEntity newUser = ConvertToUserEntity(user);
		newUser = userRepo.save(newUser);
		return ConvertToUserResponse(newUser);
	}

	private UserResponse ConvertToUserResponse(UserEntity newUser) {
		return UserResponse.builder()
				.userId(newUser.getUserId())
				.name(newUser.getName())
				.email(newUser.getEmail())
				.role(newUser.getRole())
				.createdAtTimestamp(newUser.getCreatedAtTimestamp())
				.updatedAtTimestamp(newUser.getUpdatedAtTimestamp())
				.build();
	}

	private UserEntity ConvertToUserEntity(UserRequest user) {
		return UserEntity.builder()
				.userId(UUID.randomUUID().toString())
				.email(user.getEmail())
				.password(passwordEncoder.encode(user.getPassword()))
				.role(user.getRole().toUpperCase())
				.name(user.getName())
				.build();
	}

	@Override
	public String GetUserRole(String email) {
		UserEntity user = userRepo.findByEmail(email).
				orElseThrow(()->new UsernameNotFoundException("User is not found for this Email"));
		return user.getRole();
		
	}

	@Override
	public List<UserResponse> GetAllUsers() {
		return userRepo.findAll()
				.stream()
				.map(user -> ConvertToUserResponse(user))
				.collect(Collectors.toList());
	}

	@Override
	public void DeleteUser(String UserId) {
		UserEntity userEntity = userRepo.findByUserId(UserId).orElseThrow(()-> new UsernameNotFoundException("User Not Found"));
		userRepo.delete(userEntity);
	}

	

}
