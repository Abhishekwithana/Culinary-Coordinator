package com.example.favourite_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import com.example.favourite_service.entity.Favourite;
import com.example.favourite_service.model.Item;
import com.example.favourite_service.repository.FavouriteRepository;

@Service
public class KafkaConsumerService {

    @Autowired
    private FavouriteRepository repository;

    @KafkaListener(topics = "favourite-items", groupId = "fav-group")
    public void consume(Item item) {

        System.out.println("Received item : " + item);
        Favourite fav = new Favourite();

        fav.setId(item.getId());
        fav.setItemname(item.getItemname());
        fav.setIngredients(item.getIngredients());
        fav.setManufacturer(item.getManufacturer());

        repository.save(fav);
    }
}
