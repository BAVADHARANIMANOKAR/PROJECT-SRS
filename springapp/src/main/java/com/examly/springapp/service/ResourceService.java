package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.examly.springapp.model.Resource;
import com.examly.springapp.repository.ResourceRepository;
import java.io.IOException;
import java.util.List;

@Service
public class ResourceService {

    @Autowired
    private ResourceRepository resourceRepository;

    public List<Resource> getAllResources() {
        return resourceRepository.findAll();
    }

    public Resource uploadResource(MultipartFile file) throws IOException {
        Resource resource = new Resource();
        resource.setFileName(file.getOriginalFilename());
        resource.setFileType(file.getContentType());
        resource.setFileUrl("/uploads/" + file.getOriginalFilename()); // in prod, save to disk/cloud
        return resourceRepository.save(resource);
    }

    public void deleteResource(Long resourceId) {
        Resource res = resourceRepository.findById(resourceId)
                .orElseThrow(() -> new RuntimeException("Resource not found"));
        resourceRepository.delete(res);
    }
}
