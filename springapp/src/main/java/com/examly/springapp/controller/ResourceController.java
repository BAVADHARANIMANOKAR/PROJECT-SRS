package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.examly.springapp.model.Resource;
import com.examly.springapp.service.ResourceService;
import java.io.IOException;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    @Autowired
    private ResourceService resourceService;

    // GET all resources
    @GetMapping
    public List<Resource> getAllResources() {
        return resourceService.getAllResources();
    }

    // POST upload
    @PostMapping("/upload")
    public Resource uploadResource(@RequestParam("file") MultipartFile file) throws IOException {
        return resourceService.uploadResource(file);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public Map<String, String> deleteResource(@PathVariable Long id) {
        resourceService.deleteResource(id);
        return Map.of("message", "Resource deleted successfully");
    }
}
