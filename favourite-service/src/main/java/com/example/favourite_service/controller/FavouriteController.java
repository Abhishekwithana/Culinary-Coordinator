package com.example.favourite_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.favourite_service.entity.Favourite;
import com.example.favourite_service.repository.FavouriteRepository;

@RestController
@RequestMapping("/favourites")
@CrossOrigin(origins = "*") // important for frontend
public class FavouriteController {

    @Autowired
    private FavouriteRepository repository;

    @GetMapping
    public List<Favourite> getAll() {
        return repository.findAll();
    }


    @DeleteMapping("/{id}")
    public String removeFavourite(@PathVariable String id) {
        repository.deleteById(id);
        return "Removed from favourites";
    }
}