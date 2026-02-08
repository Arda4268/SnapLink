package com.example.demo.controller;

import com.example.demo.model.ShortUrl;
import com.example.demo.service.ShortUrlService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*") // Frontend bağlanabilsin diye
public class ShortUrlController {

    @Autowired
    private ShortUrlService service;

    @PostMapping("/shorten")
    public ShortUrl shortenUrl(@RequestBody String originalUrl) {
        return service.createShortUrl(originalUrl);
    }

    @GetMapping("/{code}")
    public void redirectToOriginal(@PathVariable String code, HttpServletResponse response) throws IOException {
        ShortUrl url = service.getOriginalUrl(code);
        response.sendRedirect(url.getOriginalUrl());
    }
}