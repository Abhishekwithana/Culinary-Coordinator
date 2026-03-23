package com.example.item_service.feign;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.item_service.model.Item;

@FeignClient(name = "food-api", url = "http://host.docker.internal:3232")
public interface FoodApiClient {

    @GetMapping("/items")
    List<Item> getAllItems();

}