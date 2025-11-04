package com.v59.jsp.RetailBilling.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.v59.jsp.RetailBilling.Service.Impl.UserServiceImpl;
import com.v59.jsp.RetailBilling.io.UserRequest;
import com.v59.jsp.RetailBilling.io.UserResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class UserController {
	private final UserServiceImpl userServiceImpl;
	
	@PostMapping("/register")
	@ResponseStatus(HttpStatus.CREATED)
	public UserResponse registerUser(@RequestBody UserRequest user) {
		try {
			return userServiceImpl.Createuser(user);
		}catch(Exception e){
			e.printStackTrace();
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Unable to create user");
		}
	}
	
	
	@GetMapping("/users")
	public List<UserResponse> getallUsers(){
		return userServiceImpl.GetAllUsers();
	}
	
	@DeleteMapping("/users/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void deleteUser(@PathVariable String id) {
		try {
			userServiceImpl.DeleteUser(id);
		}catch(Exception e) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Unable to delete user");
		}
	}
}
