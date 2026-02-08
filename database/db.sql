-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: fswpproject
-- ------------------------------------------------------
-- Server version	8.0.36

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `images`
--

DROP TABLE IF EXISTS `images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8 */;
CREATE TABLE `images` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `path` varchar(255) DEFAULT NULL,
  `product_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `images`
--

LOCK TABLES `images` WRITE;
/*!40000 ALTER TABLE `images` DISABLE KEYS */;
INSERT INTO `images` VALUES (6,'src\\main\\resources\\static\\0dbb74d70643882899d216aa5846ac31.jpg',1),(7,'src\\main\\resources\\static\\575.jpeg',1),(8,'src\\main\\resources\\static\\575.jpeg',1),(9,'src\\main\\resources\\static\\0dbb74d70643882899d216aa5846ac31.jpg',1),(10,'src\\main\\resources\\static\\453542.jpg',1),(11,'src\\main\\resources\\static\\642a49ead5d3368e9459cc8bee738862.jpg',1),(12,'src\\main\\resources\\static\\7b589db94cdb307edc079f8b3bbabc09.gif',1),(13,'src\\main\\resources\\static\\aboubakar.jpg',1),(14,'src\\main\\resources\\static\\adriano.jpg',1),(15,'src\\main\\resources\\static\\atiba.jpg',1),(16,'src\\main\\resources\\static\\babel.jpg',1),(17,'src\\main\\resources\\static\\caner.jpg',1),(18,'src\\main\\resources\\static\\cenk.jpeg',1),(19,'src\\main\\resources\\static\\fabri.jpg',1),(20,'src\\main\\resources\\static\\gokhan.jpg',1),(21,'src\\main\\resources\\static\\necip.jpg',1),(22,'src\\main\\resources\\static\\negredo.jpg',1),(23,'src\\main\\resources\\static\\oguzhan.jpg',1),(24,'src\\main\\resources\\static\\pepe.jpg',1),(25,'src\\main\\resources\\static\\talisca.jpg',1),(26,'src\\main\\resources\\static\\tolgay.jpg',1),(27,'src\\main\\resources\\static\\453542.jpg',1),(28,'src\\main\\resources\\static\\575.jpeg',5),(29,'src\\main\\resources\\static\\0dbb74d70643882899d216aa5846ac31.jpg',1),(30,'src\\main\\resources\\static\\15c7c0a413eb426432932f9ec6c0bb37.jpg',1);
/*!40000 ALTER TABLE `images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8 */;
CREATE TABLE `products` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `imagepath` varchar(255) DEFAULT NULL,
  `price` varchar(255) DEFAULT NULL,
  `seller` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (34,'Forma','Her golü ayrı resital...','src\\main\\resources\\static\\aboubakar.jpg','1903 TL','BJK','BJK Forma - Aboubakar'),(35,'Forma','Hırs, güç, tecrübe...','src\\main\\resources\\static\\adriano.jpg','1903 TL','BJK','BJK Forma - Adriano'),(36,'Forma','Asi ruh, savaşçı yürek!','src\\main\\resources\\static\\atiba.jpg','1903 TL','BJK','BJK Forma - Atiba'),(37,'Forma','Saatte 119 km!','src\\main\\resources\\static\\babel.jpg','1903 TL','BJK','BJK Forma - Babel'),(38,'Forma','Sarı fişek!','src\\main\\resources\\static\\caner.jpg','1903 TL','BJK','BJK Forma - Caner'),(39,'Forma','O bir kral!','src\\main\\resources\\static\\cenk.jpeg','1903 TL','BJK','BJK Forma - Cenk'),(40,'Forma','Her zaman 1 numara!','src\\main\\resources\\static\\fabri.jpg','1903 TL','BJK','BJK Forma - Fabri'),(41,'Forma','Gönüllerin gerçek kartalı!','src\\main\\resources\\static\\gokhan.jpg','1903 TL','BJK','BJK Forma - Gökhan'),(43,'Forma','Beşiktaş\'ın çocuğu!','src\\main\\resources\\static\\necip.jpg','1903 TL','BJK','BJK Forma - Necip'),(44,'Forma','Gerçek fırtına!','src\\main\\resources\\static\\negredo.jpg','1903 TL','BJK','BJK Forma - Negredo'),(45,'Forma','Maestro Ozzy!','src\\main\\resources\\static\\oguzhan.jpg','1903 TL','BJK','BJK Forma - Oğuzhan'),(46,'Forma','Defansta duvar!','src\\main\\resources\\static\\pepe.jpg','1903 TL','BJK','BJK Forma - Pepe'),(47,'Forma','Yetenek & Zeka!','src\\main\\resources\\static\\tolgay.jpg','1903 TL','BJK','BJK Forma - Tolgay');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-03-24 20:11:22
