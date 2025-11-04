package com.v59.jsp.RetailBilling.Service.Impl;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;


import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.Entitys.CategoryEntity;
import com.v59.jsp.RetailBilling.Entitys.ItemEntity;
import com.v59.jsp.RetailBilling.Repo.CategoryRepo;
import com.v59.jsp.RetailBilling.Repo.ItemRepo;
import com.v59.jsp.RetailBilling.Service.Interfaces.ItemServiceInterface;
import com.v59.jsp.RetailBilling.io.ItemRequest;
import com.v59.jsp.RetailBilling.io.ItemResponse;


import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemServiceInterface{

	private final ItemRepo itemRepo;
	private final CategoryRepo categoryRepo;


	
	@Override
	public ItemResponse AddItem(ItemRequest request) {
		ItemEntity newItemEntity = convertToItemEntity(request);
		CategoryEntity category = categoryRepo.findBycategoryId(request.getCategoryId()).orElseThrow(()-> new RuntimeException("category not found"));
		newItemEntity.setCategory(category);
		newItemEntity = itemRepo.save(newItemEntity);
		return convertToItemResponse(newItemEntity);
	}

	private ItemResponse convertToItemResponse(ItemEntity newItemEntity) {
		return ItemResponse.builder()
				.itemid(newItemEntity.getItemid())
				.itemName(newItemEntity.getItemName())
				.description(newItemEntity.getDescription())
				.price(newItemEntity.getPrice())
				.imgUrl(newItemEntity.getImgUrl())
				.categoryId(newItemEntity.getCategory().getCategoryId())
				.categoryName(newItemEntity.getCategory().getName())
				.createdAt(newItemEntity.getCreatedAt())
				.updatedAt(newItemEntity.getUpdatedAt())
				.build();
	}

	
	private ItemEntity convertToItemEntity(ItemRequest request) {
		return ItemEntity.builder()
				.itemid(UUID.randomUUID().toString())
				.itemName(request.getItemName())
				.description(request.getDescription())
				.price(request.getPrice())
				.imgUrl(request.getImgUrl())
				.build();
	}

	@Override
	public List<ItemResponse> fetchItems() {
		return itemRepo
				.findAll()
				.stream()
				.map(Entity -> convertToItemResponse(Entity))
				.collect(Collectors.toList());
	}

	@Override
	public void DeleteItem(String id) {
		ItemEntity itemDataEntity = itemRepo.findByItemid(id).orElseThrow(()-> new RuntimeException("Item Not Found"));
		itemRepo.delete(itemDataEntity);
	}

}
