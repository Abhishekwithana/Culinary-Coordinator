package com.example.item_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.item_service.kafka.KafkaProducerService;
import com.example.item_service.model.Item;
import com.example.item_service.service.ItemService;

@RestController
@RequestMapping("/items")
@CrossOrigin(origins = "*")
public class ItemController {
    
    @Autowired
    private ItemService itemService;

    @Autowired
    private KafkaProducerService kafkaProducerService;

    @GetMapping
    public List<Item> getItems(
        @RequestParam(required = false) String itemname,
        @RequestParam(defaultValue = "0") int page, 
        @RequestParam(defaultValue = "20") int size
    ) {
        return itemService.getAllItems(itemname, page, size);
    }

    @PostMapping("/favourite")
    public String addFavourite(@RequestBody Item item) {

        kafkaProducerService.sendFavourite(item);

        return "Item sent to favourite";
    }
}
