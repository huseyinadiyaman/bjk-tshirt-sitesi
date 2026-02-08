package com.huseyin.eticaret.service;

import com.huseyin.eticaret.model.Image;
import com.huseyin.eticaret.model.Product;
import com.huseyin.eticaret.repository.ImageRepository;
import com.huseyin.eticaret.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;

@Service
public class ImageService {

    private final ImageRepository imageRepository;
    private final ProductRepository productRepository;

    @Autowired
    public ImageService(ImageRepository imageRepository, ProductRepository productRepository) {
        this.imageRepository = imageRepository;
        this.productRepository = productRepository;
    }

    private final String uploadDir = "src/main/resources/static/";
    final String uploadLocation = getClass().getClassLoader().getResource("static").toString();
    final Path uploadDirectory = Paths.get(uploadLocation.substring(6, uploadLocation.length()) );

    public String save(Long product_id, MultipartFile file) throws IOException {
        // generate a unique file name
        String fileName = StringUtils.cleanPath(file.getOriginalFilename());

        // save file to the file system
        //Path path = Paths.get(uploadDirectory + "/" + fileName);
        //Path path = Paths.get(uploadDir + "/" + fileName).toAbsolutePath();
        Path path = Paths.get(uploadDir + "/" + fileName);
        Files.copy(file.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

        Image image = new Image(
                product_id, // böylece her product un idsi ile resim datasının idsi aynı olacak
                product_id,
                path.toString()
        );

        imageRepository.save(image);

        ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/uploads/")
                .path(fileName)
                .toUriString();
        return path.toString();
    }

    public Optional<Image> getImageData(Long id) {
        return imageRepository.findById(id);
    }

    public byte[] getImage(Long id) {
        Optional<Product> product = productRepository.findById(id);
        String imagePath = product.get().getImagepath();

        Path filePath = Paths.get(imagePath);

        //InputStreamResource resource;
        //try {
        //    resource = new InputStreamResource(new FileInputStream(filePath.toFile()));
        //} catch (FileNotFoundException e) {
        //    throw new RuntimeException(e);
        //}

        //return Optional.of(resource);


        if (Files.exists(filePath)) {
            byte[] imageBytes;
            try {
                imageBytes = Files.readAllBytes(filePath);
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
            return imageBytes;
        } else {
            return null; // Handle missing images
        }
    }

    public List<Image> getAllImagesData() {
        return imageRepository.findAll();
    }

    public void deleteImageData(Long id) {
        imageRepository.deleteById(id);
    }
}
