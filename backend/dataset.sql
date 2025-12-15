-- Wipe existing data (be careful in production)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE ItemAddon;
TRUNCATE TABLE ItemIngredient;
TRUNCATE TABLE Item;
TRUNCATE TABLE Addon;
TRUNCATE TABLE Ingredient;
TRUNCATE TABLE Subcategory;
TRUNCATE TABLE Category;
SET FOREIGN_KEY_CHECKS = 1;

-- -------------------- CATEGORIES --------------------
INSERT INTO Category (id, name, createdAt, updatedAt) VALUES
(1, 'Beverages', NOW(), NOW()),
(2, 'Snacks', NOW(), NOW()),
(3, 'Desserts', NOW(), NOW()),
(4, 'Main Course', NOW(), NOW()),
(5, 'Fast Food', NOW(), NOW()),
(6, 'Soups', NOW(), NOW()),
(7, 'Salads', NOW(), NOW()),
(8, 'Breakfast', NOW(), NOW());

-- -------------------- SUBCATEGORIES --------------------
INSERT INTO Subcategory (id, name, categoryId, createdAt, updatedAt) VALUES
-- Beverages
(1, 'Hot Drinks', 1, NOW(), NOW()),
(2, 'Cold Drinks', 1, NOW(), NOW()),
(3, 'Juices', 1, NOW(), NOW()),
-- Snacks
(4, 'Chips', 2, NOW(), NOW()),
(5, 'Sandwiches', 2, NOW(), NOW()),
(6, 'Pakoras', 2, NOW(), NOW()),
-- Desserts
(7, 'Cakes', 3, NOW(), NOW()),
(8, 'Ice Cream', 3, NOW(), NOW()),
(9, 'Pastries', 3, NOW(), NOW()),
-- Main Course
(10, 'Indian', 4, NOW(), NOW()),
(11, 'Continental', 4, NOW(), NOW()),
(12, 'Asian', 4, NOW(), NOW()),
-- Fast Food
(13, 'Burgers', 5, NOW(), NOW()),
(14, 'Pizza', 5, NOW(), NOW()),
(15, 'Fries', 5, NOW(), NOW()),
-- Soups
(16, 'Vegetarian', 6, NOW(), NOW()),
(17, 'Non-Vegetarian', 6, NOW(), NOW()),
-- Salads
(18, 'Veg Salads', 7, NOW(), NOW()),
(19, 'Protein Salads', 7, NOW(), NOW()),
-- Breakfast
(20, 'Indian Breakfast', 8, NOW(), NOW()),
(21, 'Continental Breakfast', 8, NOW(), NOW());

-- -------------------- INGREDIENTS --------------------
INSERT INTO Ingredient (id, name, createdAt, updatedAt) VALUES
(1, 'Milk', NOW(), NOW()),
(2, 'Sugar', NOW(), NOW()),
(3, 'Coffee Powder', NOW(), NOW()),
(4, 'Tea Leaves', NOW(), NOW()),
(5, 'Bread', NOW(), NOW()),
(6, 'Cheese', NOW(), NOW()),
(7, 'Potato', NOW(), NOW()),
(8, 'Chocolate', NOW(), NOW()),
(9, 'Vanilla Essence', NOW(), NOW()),
(10, 'Egg', NOW(), NOW()),
(11, 'Flour', NOW(), NOW()),
(12, 'Tomato', NOW(), NOW()),
(13, 'Onion', NOW(), NOW()),
(14, 'Butter', NOW(), NOW()),
(15, 'Chicken', NOW(), NOW()),
(16, 'Rice', NOW(), NOW()),
(17, 'Spinach', NOW(), NOW()),
(18, 'Olive Oil', NOW(), NOW()),
(19, 'Lettuce', NOW(), NOW()),
(20, 'Honey', NOW(), NOW());

-- -------------------- ADDONS --------------------
INSERT INTO Addon (id, name, createdAt, updatedAt) VALUES
(1, 'Extra Sugar', NOW(), NOW()),
(2, 'Whipped Cream', NOW(), NOW()),
(3, 'Cheese Slice', NOW(), NOW()),
(4, 'Chocolate Syrup', NOW(), NOW()),
(5, 'Caramel Drizzle', NOW(), NOW()),
(6, 'Extra Cheese', NOW(), NOW()),
(7, 'Garlic Dip', NOW(), NOW()),
(8, 'Peri-Peri Spice', NOW(), NOW()),
(9, 'Honey Glaze', NOW(), NOW()),
(10, 'Egg Topper', NOW(), NOW()),
(11, 'Ice Cream Scoop', NOW(), NOW()),
(12, 'Croutons', NOW(), NOW());

-- -------------------- ITEMS --------------------
INSERT INTO Item (id, name, description, cost, isVeg, categoryId, subcategoryId, createdAt, updatedAt) VALUES
-- Beverages
(1, 'Espresso', 'Strong black coffee shot.', 55.00, 1, 1, 1, NOW(), NOW()),
(2, 'Cappuccino', 'Creamy coffee with milk foam.', 90.00, 1, 1, 1, NOW(), NOW()),
(3, 'Iced Latte', 'Cold milk coffee.', 110.00, 1, 1, 2, NOW(), NOW()),
(4, 'Fresh Orange Juice', '100% pure squeezed orange.', 80.00, 1, 1, 3, NOW(), NOW()),
(5, 'Green Tea', 'Refreshing detox tea.', 60.00, 1, 1, 1, NOW(), NOW()),

-- Snacks
(6, 'Masala Chips', 'Crispy spiced chips.', 45.00, 1, 2, 4, NOW(), NOW()),
(7, 'Cheese Sandwich', 'Toasted sandwich with melted cheese.', 75.00, 1, 2, 5, NOW(), NOW()),
(8, 'Veg Pakora', 'Deep fried gram flour fritters.', 50.00, 1, 2, 6, NOW(), NOW()),
(9, 'Paneer Sandwich', 'Cottage cheese sandwich.', 85.00, 1, 2, 5, NOW(), NOW()),

-- Desserts
(10, 'Chocolate Cake', 'Moist chocolate cake slice.', 130.00, 1, 3, 7, NOW(), NOW()),
(11, 'Vanilla Ice Cream', 'Classic vanilla scoop.', 70.00, 1, 3, 8, NOW(), NOW()),
(12, 'Chocolate Pastry', 'Soft layered pastry.', 95.00, 1, 3, 9, NOW(), NOW()),
(13, 'Strawberry Sundae', 'Strawberry ice cream and toppings.', 100.00, 1, 3, 8, NOW(), NOW()),

-- Main Course
(14, 'Butter Chicken', 'Creamy tomato chicken curry.', 220.00, 0, 4, 10, NOW(), NOW()),
(15, 'Paneer Butter Masala', 'Rich curry with paneer cubes.', 190.00, 1, 4, 10, NOW(), NOW()),
(16, 'Veg Fried Rice', 'Wok tossed rice with veggies.', 150.00, 1, 4, 12, NOW(), NOW()),
(17, 'Chicken Fried Rice', 'Rice tossed with chicken and soy.', 170.00, 0, 4, 12, NOW(), NOW()),

-- Fast Food
(18, 'Cheese Burger', 'Loaded beef burger with cheese.', 180.00, 0, 5, 13, NOW(), NOW()),
(19, 'Veg Pizza', 'Cheesy vegetable pizza.', 220.00, 1, 5, 14, NOW(), NOW()),
(20, 'Chicken Pizza', 'Pizza with spicy chicken chunks.', 250.00, 0, 5, 14, NOW(), NOW()),
(21, 'French Fries', 'Golden crispy fries.', 80.00, 1, 5, 15, NOW(), NOW()),

-- Soups
(22, 'Tomato Soup', 'Tangy and creamy tomato soup.', 90.00, 1, 6, 16, NOW(), NOW()),
(23, 'Chicken Soup', 'Classic comfort soup.', 110.00, 0, 6, 17, NOW(), NOW()),

-- Salads
(24, 'Caesar Salad', 'Lettuce with dressing and croutons.', 130.00, 1, 7, 18, NOW(), NOW()),
(25, 'Protein Bowl', 'High protein salad mix.', 150.00, 1, 7, 19, NOW(), NOW()),

-- Breakfast
(26, 'Pancakes', 'Fluffy pancakes with syrup.', 120.00, 1, 8, 21, NOW(), NOW()),
(27, 'Masala Dosa', 'Crispy rice crepe with potato filling.', 100.00, 1, 8, 20, NOW(), NOW()),
(28, 'Omelette', 'Egg omelette with herbs.', 80.00, 0, 8, 21, NOW(), NOW()),
(29, 'Aloo Paratha', 'Stuffed wheat flatbread with butter.', 90.00, 1, 8, 20, NOW(), NOW());

-- -------------------- ITEM INGREDIENTS --------------------
INSERT INTO ItemIngredient (itemId, ingredientId) VALUES
-- Beverages
(1, 3),
(2, 1), (2, 3), (2, 2),
(3, 1), (3, 2), (3, 3),
(4, 2),
(5, 4),
-- Snacks
(6, 7), (6, 8),
(7, 5), (7, 6),
(8, 11), (8, 13),
(9, 5), (9, 6), (9, 14),
-- Desserts
(10, 8), (10, 2), (10, 11),
(11, 9), (11, 2),
(12, 8), (12, 2),
(13, 8), (13, 9),
-- Main Course
(14, 15), (14, 12), (14, 13), (14, 14),
(15, 6), (15, 12), (15, 13), (15, 14),
(16, 16), (16, 13), (16, 12),
(17, 15), (17, 16),
-- Fast Food
(18, 6), (18, 10), (18, 12),
(19, 6), (19, 12), (19, 13),
(20, 6), (20, 15), (20, 12),
(21, 7),
-- Soups
(22, 12), (22, 13),
(23, 15), (23, 12), (23, 13),
-- Salads
(24, 19), (24, 18),
(25, 10), (25, 17), (25, 19),
-- Breakfast
(26, 11), (26, 2), (26, 20),
(27, 7), (27, 11),
(28, 10), (28, 18),
(29, 7), (29, 14), (29, 11);

-- -------------------- ITEM ADDONS --------------------
INSERT INTO ItemAddon (itemId, addonId) VALUES
(1, 1),
(2, 2),
(3, 2),
(3, 5),
(4, 9),
(7, 3),
(9, 3),
(10, 4),
(10, 5),
(11, 4),
(12, 5),
(13, 4),
(14, 7),
(15, 7),
(16, 8),
(17, 8),
(18, 6),
(18, 7),
(19, 6),
(20, 6),
(21, 8),
(22, 12),
(23, 12),
(24, 9),
(25, 9),
(26, 11),
(26, 5),
(27, 9),
(28, 10),
(29, 9);
