package com.v59.jsp.RetailBilling.Service.Interfaces;

import java.util.List;

import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.io.CategoryRequest;
import com.v59.jsp.RetailBilling.io.CategoryResponse;

@Service
public interface CategoryServiceInterface {
	public CategoryResponse addCategory(CategoryRequest cat);
	public List<CategoryResponse> fetch();
	public void Delete(String CategoryId);
}
