package com.example.favourite_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Favourite {
    
    @Id
    private String id;

    private String itemname;

    @Column(columnDefinition = "TEXT")
    private String ingredients;
    private String manufacturer;
}
