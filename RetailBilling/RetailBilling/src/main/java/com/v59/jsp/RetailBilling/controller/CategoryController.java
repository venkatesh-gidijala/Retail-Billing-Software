package com.v59.jsp.RetailBilling.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.v59.jsp.RetailBilling.Service.Impl.CategoryServiceImpl;
import com.v59.jsp.RetailBilling.io.CategoryRequest;
import com.v59.jsp.RetailBilling.io.CategoryResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
///End points you have to change
public class CategoryController {
	
	private final CategoryServiceImpl categoryServiceImpl;
	
	@PostMapping("/admin/Category")
	@ResponseStatus(HttpStatus.CREATED)
	public CategoryResponse Add(@RequestBody CategoryRequest data) {
		return categoryServiceImpl.addCategory(data);
	}
	
	@GetMapping("/Category")
	public List<CategoryResponse> Fetch(){
		return categoryServiceImpl.fetch();
	}
	
	@DeleteMapping("/admin/Category/{categoryId}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void Delete(@PathVariable String categoryId) {
		categoryServiceImpl.Delete(categoryId);
	}
		
	
	
}
