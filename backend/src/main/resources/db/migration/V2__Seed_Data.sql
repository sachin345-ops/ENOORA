-- Products
INSERT INTO products (name, description, price, discount_price, stock, sku, pack_size, origin, nutrition_info, is_active, image_url)
VALUES 
('Kala Namak Rice (Premium)', 'The Buddha Rice - Aromatic, nutrient-rich, and GI tagged from Siddharthnagar. Known for its distinct aroma and soft texture.', 199.00, NULL, 100, 'KNR-001', '1kg', 'Siddharthnagar, UP', '{"calories": 350, "protein": "8g", "fat": "0.5g"}', TRUE, '/images/knr-1kg.jpg'),
('Kala Namak Rice (Family Pack)', 'Perfect for daily consumption. Authentic aroma and taste for the whole family.', 899.00, 850.00, 50, 'KNR-005', '5kg', 'Siddharthnagar, UP', '{"calories": 350, "protein": "8g", "fat": "0.5g"}', TRUE, '/images/knr-5kg.jpg'),
('Kala Namak Rice (Value Pack)', 'Bulk pack for rice lovers. Best value for money for this heritage grain.', 1699.00, 1599.00, 20, 'KNR-010', '10kg', 'Siddharthnagar, UP', '{"calories": 350, "protein": "8g", "fat": "0.5g"}', TRUE, '/images/knr-10kg.jpg');
