package com.v59.jsp.RetailBilling.Service.Impl;

import java.util.Collections;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.Entitys.UserEntity;
import com.v59.jsp.RetailBilling.Repo.UserRepo;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class AppUserDetailService implements UserDetailsService{
	private final UserRepo userRepo;
	
	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		UserEntity user =  userRepo.findByEmail(email)
				.orElseThrow(()-> new UsernameNotFoundException("Email is not found"));
		return new User(user.getEmail(),user.getPassword(),Collections.singleton(new SimpleGrantedAuthority(user.getRole())));
	}
	
	
}
