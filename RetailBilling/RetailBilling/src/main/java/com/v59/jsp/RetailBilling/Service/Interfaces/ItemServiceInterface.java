package com.v59.jsp.RetailBilling.Service.Interfaces;

import java.util.List;

import org.springframework.stereotype.Service;

import com.v59.jsp.RetailBilling.io.ItemRequest;
import com.v59.jsp.RetailBilling.io.ItemResponse;

@Service
public interface ItemServiceInterface {
	ItemResponse AddItem(ItemRequest request);
	List<ItemResponse> fetchItems();
	void DeleteItem(String id);
}
