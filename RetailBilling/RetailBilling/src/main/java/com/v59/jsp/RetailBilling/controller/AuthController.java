package com.v59.jsp.RetailBilling.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.v59.jsp.RetailBilling.Service.Impl.AppUserDetailService;
import com.v59.jsp.RetailBilling.Service.Impl.UserServiceImpl;
import com.v59.jsp.RetailBilling.Util.JwtUtil;
import com.v59.jsp.RetailBilling.io.AuthRequest;
import com.v59.jsp.RetailBilling.io.AuthResponse;

import lombok.RequiredArgsConstructor;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequiredArgsConstructor
public class AuthController {
	
	private final PasswordEncoder passwordEncoder;
	private final AuthenticationManager authenticationManager;
	private final AppUserDetailService appUserDetailService;
	private final JwtUtil jwtUtil;
	private final UserServiceImpl userServiceImpl;
	
	@PostMapping("/encode")
	public String passwordEncoder(@RequestBody Map<String, String> request) {
		return passwordEncoder.encode(request.get("password"));
	}
	
	@PostMapping("/login")
	public AuthResponse AuthenticateUser(@RequestBody AuthRequest data) throws Exception {
		authenticate(data.getEmail(),data.getPassword());
		final UserDetails userDetails = appUserDetailService.loadUserByUsername(data.getEmail());
		final String token = jwtUtil.generateToken(userDetails);
		final String role = userServiceImpl.GetUserRole(data.getEmail());
		return new AuthResponse(data.getEmail(),token,role);
	}

	private void authenticate(String email, String password) throws Exception {
		try {
			authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, password));
		}catch(DisabledException e) {
			throw new Exception("User Was Disabled");
		}catch(BadCredentialsException e) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Email or Password is Invalid");
		}
	}
}
