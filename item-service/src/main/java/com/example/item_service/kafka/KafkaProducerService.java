package com.example.item_service.kafka;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import com.example.item_service.model.Item;

@Service
public class KafkaProducerService {

    @Autowired
    private KafkaTemplate<String, Item> kafkaTemplate;

    private static final String TOPIC = "favourite-items";

    public void sendFavourite(Item item) {
        System.out.println("Sending item to Kafka: " + item);

        kafkaTemplate.send(TOPIC, item)
            .whenComplete((result, ex) -> {
                if (ex == null) {
                    System.out.println("Item sent successfully");
                } else {
                    System.out.println("Failed to send Item: " + ex.getMessage());
                }
            });
    }
}
