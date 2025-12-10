-- phpMyAdmin SQL Dump
-- version 4.9.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Dec 09, 2025 at 12:17 PM
-- Server version: 8.0.17
-- PHP Version: 7.3.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `computerstore`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `order_date` datetime NOT NULL,
  `total_price` int(11) NOT NULL DEFAULT '0',
  `status` varchar(50) NOT NULL COMMENT 'pending,paid'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`order_id`, `user_id`, `product_id`, `quantity`, `order_date`, `total_price`, `status`) VALUES
(15, 9, 7, 2, '2025-12-09 17:49:13', 102, 'pending'),
(16, 9, 12, 1, '2025-12-09 17:49:13', 1499, 'pending'),
(17, 9, 2, 1, '2025-12-09 17:49:13', 8000, 'pending'),
(18, 8, 6, 3, '2025-12-09 17:51:21', 48, 'pending'),
(19, 8, 1, 1, '2025-12-09 17:51:21', 3500, 'pending'),
(20, 8, 10, 1, '2025-12-09 17:51:21', 2999, 'pending'),
(21, 9, 9, 2, '2025-12-09 18:01:23', 77998, 'pending');

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `product_id` int(11) NOT NULL,
  `product_name` varchar(120) NOT NULL,
  `detail` varchar(120) NOT NULL,
  `category` varchar(100) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT '0',
  `price` decimal(10,2) NOT NULL,
  `image_url` varchar(512) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`product_id`, `product_name`, `detail`, `category`, `quantity`, `price`, `image_url`) VALUES
(1, 'SSD 1TB', 'Solid State Drive 1TB', 'Storage', 149, '3500.00', 'https://www.uboncomputer.co.th/pub/media/catalog/product/cache/566bac40c34e1b79304197de40a22c99/2/_/2_wds100t3b0e.jpg'),
(2, 'Ryzen 7 5800X', '8-core, 16-thread processor', 'CPU', 49, '8000.00', 'https://media-cdn.bnn.in.th/52122/AMD-CPU-Ryzen7-5800X-3.8GHz-8C-16T-AM4-gen5-1.jpg'),
(6, 'Wireless Mouse', 'Ergonomic wireless mouse with Bluetooth and USB receiver. Includes adjustable DPI settings', 'Mouse', 96, '15.99', 'https://www.keychron.co.th/cdn/shop/files/Lemokey-G2-wireless-mouse-black_900x.jpg?v=1727287421'),
(7, '1 TB External USB 3.0 Hard Drive', 'High-speed 1TB external hard drive for easy data storage and backup with USB 3.0 compatibility', 'Storage', 48, '50.99', 'https://m.media-amazon.com/images/I/314q0+hB7-L._AC_UF1000,1000_QL80_.jpg'),
(8, 'Intel Core i9-13900K', '24 cores (8 performance, 16 efficiency), 3.0GHz, LGA 1700', 'CPU', 15, '25999.00', 'https://i5.walmartimages.com/seo/Intel-Core-i9-13900K-CPU-3-GHz-24-Core-LGA-1700-Processor-BX8071513900K_b2db16c4-b0af-4275-80fd-0279f65405fb.82cc72f42c95e933bc0ab5ef94ce55a1.jpeg'),
(9, 'NVIDIA GeForce RTX 3080', '10GB GDDR6X, 8704 CUDA cores, ray tracing, DLSS', 'GPU', 23, '38999.00', 'https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/ampere/rtx-3080/images/design/geforce-rtx-3080-4-960.jpg'),
(10, 'Corsair Vengeance LPX 16GB', '16GB (2 x 8GB) DDR4 3200MHz, high-performance memory', 'RAM', 67, '2999.00', 'https://img.lazcdn.com/g/p/7e885ca22a2fccf6e16a4a45c078facd.jpg_720x720q80.jpg'),
(11, 'Samsung 970 EVO Plus 1TB', 'NVMe M.2 SSD, up to 3500MB/s read, 3300MB/s write', 'Storage', 40, '4599.00', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbMlc6SSIMil8egJYpr04MmVSeV-LlYr_Wyg&s'),
(12, 'Cooler Master Hyper 212', '4 heat pipes, 200W TDP, aluminum fin design, 120mm fan', 'CPU Cooler', 59, '1499.00', 'https://a.storyblok.com/f/281110/1500x1500/ebdd2ef6b1/hyper-212-black-01-gallery-05.png/m/960x0/smart');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `user_id` int(11) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `password` varchar(100) NOT NULL,
  `house_no` varchar(100) NOT NULL,
  `province` varchar(120) NOT NULL,
  `district` varchar(120) NOT NULL,
  `subdistrict` varchar(120) NOT NULL,
  `postcode` int(11) NOT NULL,
  `road` varchar(120) NOT NULL,
  `role` varchar(120) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`user_id`, `first_name`, `last_name`, `password`, `house_no`, `province`, `district`, `subdistrict`, `postcode`, `road`, `role`) VALUES
(5, 'Somrak', 'Somrak88', '$2b$10$0oswW.3BxCMa0zCUFSwULOAmET9pqpnKWv4gdndpo4/5K9iMBH2QK', 'sda', 'sad', 'sad', 'sda', 12356, 'dsa', 'customer'),
(7, 'Somchai', 'Phan', '$2b$10$vtkUWQiq2cvYU32j5i98hu8RYfpkSHfr3HnzpF9pFmJZqeN2kQ6Ha', '123/4', 'Bangkok', 'Chatuchak', 'Lat Phao', 10100, 'Phaholyothin', 'employee'),
(8, 'Somying', 'Srisuk', '$2b$10$Fw8MoXbeV9yNEPbaqYUW6uIjtHx6dA1UB6neg8TJXS4gi3eq/UjHq', '456/7', 'Chiang Mai', 'Mueang', 'Chang Phueak', 50200, 'Nimmanhaemin', 'employee'),
(9, 'Sommai', 'Jarern', '$2b$10$1.PMc.J19vUA/I3EyRjIZeF2noBvNLvHOui4lNflnQq5cbhUW8zXa', '149/89', 'Bangkok', 'Bang Kapi', 'Hua Mak', 10240, 'Ramkhamhaeng', 'customer');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`product_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `product`
--
ALTER TABLE `product`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
