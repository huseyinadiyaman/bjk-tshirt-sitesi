package com.huseyin.eticaret.controller;

import com.huseyin.eticaret.service.ImageService;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/images")
public class ImageController {
    // TODO: upload, get, delete

    private final ImageService imageService;

    @Autowired
    public ImageController(ImageService imageService) {
        this.imageService = imageService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getImageData(@PathVariable Long id) {
        return ResponseEntity.ok().body(imageService.getImageData(id));

    }

    @GetMapping(value = "/{id}/img", produces = MediaType.IMAGE_JPEG_VALUE)
    public ResponseEntity<Object> getImage(@PathVariable Long id) {
        return ResponseEntity.ok().body(imageService.getImage(id));

    }

    @GetMapping("/all")
    public ResponseEntity<Object> getAllImagesData() {
        return ResponseEntity.ok().body(imageService.getAllImagesData());

    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Object> uploadImage(@RequestParam MultipartFile file) {
        try {
            String fileUrl = imageService.save(1L, file);
            return ResponseEntity.ok().body(fileUrl);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @PostMapping(value = "/", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Object> upload(@RequestParam Long product_id, @RequestParam MultipartFile file) {
        try {
            String filePath = imageService.save(product_id, file);
            return ResponseEntity.ok().body(filePath);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable Long id) {
        imageService.deleteImageData(id);
        return ResponseEntity.ok().body("deleted");
    }



}
