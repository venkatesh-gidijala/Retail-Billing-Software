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

import com.v59.jsp.RetailBilling.Service.Impl.ItemServiceImpl;
import com.v59.jsp.RetailBilling.io.ItemRequest;
import com.v59.jsp.RetailBilling.io.ItemResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class ItemController {
	private final ItemServiceImpl itemServiceImpl;

	@PostMapping("/admin/add")
	@ResponseStatus(HttpStatus.ACCEPTED)
	public ItemResponse AddItem(@RequestBody ItemRequest itemRequest) {
		return itemServiceImpl.AddItem(itemRequest);
	}
	
	@GetMapping("/items")
	public List<ItemResponse> fetchItems(){
		return itemServiceImpl.fetchItems();
	}
	
	@DeleteMapping("/admin/delete/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void DeleteItem(@PathVariable String id) {
		try {
			itemServiceImpl.DeleteItem(id);
		}catch(Exception e) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found");
		}
	}
	
}
