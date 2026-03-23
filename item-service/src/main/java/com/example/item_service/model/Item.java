package com.example.item_service.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Item {
    
    private String id;
    private String itemname;

    private String ingredients;
    private String manufacturer;
}
