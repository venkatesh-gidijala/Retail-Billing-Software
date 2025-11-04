package com.v59.jsp.RetailBilling.Service.Impl;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import javax.management.RuntimeErrorException;

import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.Entitys.CategoryEntity;
import com.v59.jsp.RetailBilling.Repo.CategoryRepo;
import com.v59.jsp.RetailBilling.Repo.ItemRepo;
import com.v59.jsp.RetailBilling.Service.Interfaces.CategoryServiceInterface;
import com.v59.jsp.RetailBilling.io.CategoryRequest;
import com.v59.jsp.RetailBilling.io.CategoryResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryServiceInterface{

	private final CategoryRepo categoryRepo;
	private final ItemRepo itemRepo;
	
	
	@Override
	public CategoryResponse addCategory(CategoryRequest data) {
		CategoryEntity newCategory = convertToEntiry(data);
		newCategory = categoryRepo.save(newCategory);
		return convertToResponse(newCategory);
	}

	private CategoryResponse convertToResponse(CategoryEntity newCategory) {
		Integer itemsCountInteger = itemRepo.countByCategoryId(newCategory.getId());
		return CategoryResponse.builder()
				.categoryId(newCategory.getCategoryId())
				.imageUrl(newCategory.getImageUrl())
				.name(newCategory.getName())
				.description(newCategory.getDescription())
				.bgColor(newCategory.getBgColor())
				.items(itemsCountInteger)
				.createdATimestamp(newCategory.getCreatedATimestamp())
				.updatedATimestamp(newCategory.getUpdatedATimestamp())
				.build();
	}

	private CategoryEntity convertToEntiry(CategoryRequest data) {
		return CategoryEntity.builder()
				.categoryId(UUID.randomUUID().toString())
				.imageUrl(data.getImageUrl())
				.name(data.getName())
				.description(data.getDescription())
				.bgColor(data.getBgColor())
				.build();
	}

	@Override
	public List<CategoryResponse> fetch() {
		return categoryRepo.findAll()
				.stream()
				.map(ele -> convertToResponse(ele))
				.collect(Collectors.toList());
	}

	@Override
	public void Delete(String CategoryId) {
		 CategoryEntity cat = categoryRepo.findBycategoryId(CategoryId)
				.orElseThrow(() -> new RuntimeException("No Category found"));
		 categoryRepo.delete(cat);
	}

}
