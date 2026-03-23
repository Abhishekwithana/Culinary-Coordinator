package com.example.favourite_service.model;


import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Item {

    private String id;
    private String itemname;
    
    @Column(columnDefinition = "TEXT")
    private String ingredients;
    private String manufacturer;

}
