package com.example.item_service.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.item_service.feign.FoodApiClient;
import com.example.item_service.model.Item;

@Service
public class ItemService {
    
    @Autowired
    private FoodApiClient foodApiClient;

    public List<Item> getAllItems(String itemname, int page, int size) {
        List<Item> allItems = foodApiClient.getAllItems();

    if (itemname != null && !itemname.isEmpty()) {
        allItems = allItems.stream()
                .filter(item -> item.getItemname() != null &&
                        item.getItemname().toLowerCase()
                                .contains(itemname.toLowerCase()))
                .toList();
    }

    int start = page * size;
    int end = Math.min(start + size, allItems.size());

    if (start >= allItems.size()) {
        return List.of();
    }

    return allItems.subList(start, end);
    }
}
