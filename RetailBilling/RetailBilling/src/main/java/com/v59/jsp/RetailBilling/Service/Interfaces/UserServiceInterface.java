package com.v59.jsp.RetailBilling.Service.Interfaces;

import java.util.List;

import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.io.UserRequest;
import com.v59.jsp.RetailBilling.io.UserResponse;

@Service
public interface UserServiceInterface {
	UserResponse Createuser(UserRequest user);
	String GetUserRole(String email);
	List<UserResponse> GetAllUsers();
	void DeleteUser(String UserId);
}
