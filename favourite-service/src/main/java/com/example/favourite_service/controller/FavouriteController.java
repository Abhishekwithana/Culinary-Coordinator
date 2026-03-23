package com.example.favourite_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.favourite_service.entity.Favourite;
import com.example.favourite_service.repository.FavouriteRepository;

@RestController
@RequestMapping("/favourites")
@CrossOrigin(origins = "*")
public class FavouriteController {

    @Autowired
    private FavouriteRepository repository;

    @GetMapping
    public List<Favourite> getAll() {
        return repository.findAll();
    }
}
