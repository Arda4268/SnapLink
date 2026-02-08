package com.example.demo.service;

import com.example.demo.model.ShortUrl;
import com.example.demo.repository.ShortUrlRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.UUID;

@Service
public class ShortUrlService {
    @Autowired
    private ShortUrlRepository repository;

    public ShortUrl createShortUrl(String originalUrl) {
        ShortUrl shortUrl = new ShortUrl();
        shortUrl.setOriginalUrl(originalUrl);
        // Basitlik olması için UUID'nin ilk 8 karakterini alıyoruz
        shortUrl.setShortCode(UUID.randomUUID().toString().substring(0, 8));
        return repository.save(shortUrl);
    }

    public ShortUrl getOriginalUrl(String shortCode) {
        ShortUrl url = repository.findByShortCode(shortCode)
                .orElseThrow(() -> new RuntimeException("Link bulunamadı!"));
        url.setClickCount(url.getClickCount() + 1);
        return repository.save(url);
    }
}