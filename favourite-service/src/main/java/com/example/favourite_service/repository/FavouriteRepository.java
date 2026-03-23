package com.example.favourite_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.favourite_service.entity.Favourite;

@Repository
public interface FavouriteRepository extends JpaRepository<Favourite, String> {
    
}
