// Sample products with images and emojis
const sampleProducts = [
    {
        _id: '1',
        name: '📱 iPhone 15 Pro',
        price: 999.99,
        description: 'Latest iPhone with titanium design and advanced camera system 📸✨',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
        featured: true,
        emoji: '📱'
    },
    {
        _id: '2',
        name: '👕 Premium Cotton T-Shirt',
        price: 29.99,
        description: 'Comfortable 100% organic cotton t-shirt in various colors 🌈👌',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        featured: true,
        emoji: '👕'
    },
    {
        _id: '3',
        name: '💻 MacBook Air M2',
        price: 1199.99,
        description: 'Powerful and lightweight laptop with M2 chip for ultimate performance 🚀⚡',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
        featured: false,
        emoji: '💻'
    },
    {
        _id: '4',
        name: '👟 Running Sneakers',
        price: 89.99,
        description: 'Comfortable running shoes with advanced cushioning technology 🏃‍♂️💨',
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
        featured: true,
        emoji: '👟'
    },
    {
        _id: '5',
        name: '🎧 Wireless Headphones',
        price: 199.99,
        description: 'Premium noise-canceling wireless headphones with 30-hour battery 🔋🎵',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🎧'
    },
    {
        _id: '6',
        name: '👗 Summer Dress',
        price: 79.99,
        description: 'Elegant floral summer dress perfect for any occasion 🌸☀️',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
        featured: false,
        emoji: '👗'
    },
    {
        _id: '7',
        name: '⌚ Smart Watch',
        price: 299.99,
        description: 'Advanced fitness tracking and health monitoring smartwatch 💪📊',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        featured: true,
        emoji: '⌚'
    },
    {
        _id: '8',
        name: '🎒 Travel Backpack',
        price: 59.99,
        description: 'Durable waterproof backpack perfect for travel and outdoor adventures 🌍🏔️',
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🎒'
    },
    {
        _id: '9',
        name: '🕶️ Sunglasses',
        price: 149.99,
        description: 'Stylish UV protection sunglasses with polarized lenses ☀️😎',
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🕶️'
    },
    {
        _id: '10',
        name: '👖 Denim Jeans',
        price: 69.99,
        description: 'Classic fit denim jeans made from premium quality fabric 👌✨',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
        featured: false,
        emoji: '👖'
    },
    {
        _id: '11',
        name: '📚 Programming Book Set',
        price: 149.99,
        description: 'Complete collection of modern programming books for developers 💻📖',
        category: 'Books',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        featured: true,
        emoji: '📚'
    },
    {
        _id: '12',
        name: '🏠 Smart Home Hub',
        price: 179.99,
        description: 'Control all your smart devices with voice commands and app integration 🎙️🏡',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🏠'
    },
    {
        _id: '13',
        name: '🍳 Non-Stick Cookware Set',
        price: 89.99,
        description: 'Professional grade non-stick pans and pots for perfect cooking 👨‍🍳✨',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🍳'
    },
    {
        _id: '14',
        name: '🎮 Gaming Controller',
        price: 59.99,
        description: 'Wireless gaming controller with haptic feedback and precision controls 🕹️⚡',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🎮'
    },
    {
        _id: '15',
        name: '🧴 Skincare Bundle',
        price: 79.99,
        description: 'Complete skincare routine with natural ingredients for glowing skin ✨🌿',
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🧴'
    },
    {
        _id: '16',
        name: '🏋️ Adjustable Dumbbells',
        price: 299.99,
        description: 'Space-saving adjustable dumbbells for complete home workouts 💪🏠',
        category: 'Sports & Fitness',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🏋️'
    },
    {
        _id: '17',
        name: '🌱 Indoor Plant Collection',
        price: 49.99,
        description: 'Beautiful low-maintenance plants to brighten up your living space 🪴🌿',
        category: 'Home & Garden',
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🌱'
    },
    {
        _id: '18',
        name: '☕ Coffee Maker Machine',
        price: 199.99,
        description: 'Programmable coffee maker with built-in grinder for perfect brew ☕⏰',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
        featured: false,
        emoji: '☕'
    },
    {
        _id: '19',
        name: '🎨 Art Supply Kit',
        price: 69.99,
        description: 'Complete art supplies for painting, drawing and creative projects 🖌️🎭',
        category: 'Arts & Crafts',
        image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🎨'
    },
    {
        _id: '20',
        name: '🚗 Car Phone Mount',
        price: 24.99,
        description: 'Secure magnetic phone mount for safe hands-free driving 📱🛣️',
        category: 'Automotive',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🚗'
    },
    {
        _id: '21',
        name: '🎵 Bluetooth Speaker',
        price: 79.99,
        description: 'Portable waterproof speaker with 360-degree sound and bass boost 🔊💧',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🎵'
    },
    {
        _id: '22',
        name: '🧸 Plush Teddy Bear',
        price: 34.99,
        description: 'Soft and cuddly teddy bear perfect for kids and collectors 🤗❤️',
        category: 'Toys & Games',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🧸'
    },
    {
        _id: '23',
        name: '💍 Silver Jewelry Set',
        price: 129.99,
        description: 'Elegant sterling silver necklace and earrings set ✨💎',
        category: 'Jewelry',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
        featured: false,
        emoji: '💍'
    },
    {
        _id: '24',
        name: '📷 Digital Camera',
        price: 599.99,
        description: 'Professional mirrorless camera with 4K video and image stabilization 📸🎬',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop',
        featured: true,
        emoji: '📷'
    },
    {
        _id: '25',
        name: '🛏️ Memory Foam Pillow',
        price: 39.99,
        description: 'Ergonomic memory foam pillow for better sleep and neck support 😴💤',
        category: 'Home & Bedroom',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🛏️'
    },
    {
        _id: '26',
        name: '👔 Men\'s Business Suit',
        price: 299.99,
        description: 'Professional tailored suit perfect for business meetings and formal events 💼✨',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop',
        featured: true,
        emoji: '👔'
    },
    {
        _id: '27',
        name: '👚 Women\'s Blouse',
        price: 49.99,
        description: 'Elegant silk blouse available in multiple colors for office or casual wear 🌸💫',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
        featured: false,
        emoji: '👚'
    },
    {
        _id: '28',
        name: '🩳 Men\'s Cargo Shorts',
        price: 39.99,
        description: 'Comfortable cotton cargo shorts with multiple pockets for summer activities 🌞🏖️',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1506629905607-45cf2ce2a222?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🩳'
    },
    {
        _id: '29',
        name: '👠 Women\'s High Heels',
        price: 89.99,
        description: 'Stylish high heel shoes perfect for special occasions and evening wear ✨💃',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop',
        featured: true,
        emoji: '👠'
    },
    {
        _id: '30',
        name: '🧥 Men\'s Leather Jacket',
        price: 199.99,
        description: 'Classic genuine leather jacket with modern fit and timeless style 🏍️🔥',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🧥'
    },
    {
        _id: '31',
        name: '👖 Women\'s Skinny Jeans',
        price: 59.99,
        description: 'Comfortable stretch skinny jeans that fit perfectly and look great 👌💙',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
        featured: false,
        emoji: '👖'
    },
    {
        _id: '32',
        name: '🩱 Women\'s Swimsuit',
        price: 69.99,
        description: 'Stylish one-piece swimsuit with UV protection for beach and pool 🏊‍♀️🌊',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🩱'
    },
    {
        _id: '33',
        name: '🩲 Men\'s Boxer Briefs',
        price: 24.99,
        description: 'Comfortable cotton boxer briefs pack of 3 for everyday wear 🩲👌',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🩲'
    },
    {
        _id: '34',
        name: '🧣 Winter Scarf',
        price: 34.99,
        description: 'Warm cashmere scarf available in multiple colors for cold weather ❄️🧣',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🧣'
    },
    {
        _id: '35',
        name: '👘 Women\'s Maxi Dress',
        price: 89.99,
        description: 'Flowing maxi dress perfect for summer events and casual outings 🌺☀️',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1566479179817-c0ae29273eef?w=400&h=400&fit=crop',
        featured: true,
        emoji: '👘'
    },
    {
        _id: '36',
        name: '✨ Modern Cocktail Dress',
        price: 129.99,
        description: 'Sleek modern cocktail dress with elegant cut perfect for parties and events 🍸💃',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=400&fit=crop',
        featured: true,
        emoji: '✨'
    },
    {
        _id: '37',
        name: '🌸 Floral Midi Dress',
        price: 79.99,
        description: 'Beautiful floral print midi dress with modern silhouette for spring style 🌷🦋',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🌸'
    },
    {
        _id: '38',
        name: '🖤 Little Black Dress',
        price: 99.99,
        description: 'Classic little black dress with contemporary twist - perfect for any occasion 🖤✨',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🖤'
    },
    {
        _id: '39',
        name: '💫 Wrap Dress',
        price: 69.99,
        description: 'Flattering wrap dress in soft fabric with modern print and comfortable fit 🌟👗',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop',
        featured: false,
        emoji: '💫'
    },
    {
        _id: '40',
        name: '🌙 Off-Shoulder Dress',
        price: 89.99,
        description: 'Trendy off-shoulder dress with modern cut perfect for date nights 💕🌙',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1544957992-20514f595d6f?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🌙'
    },
    {
        _id: '41',
        name: '🦋 Bodycon Dress',
        price: 59.99,
        description: 'Figure-hugging bodycon dress with modern design for confident style 💪✨',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🦋'
    },
    {
        _id: '42',
        name: '🌈 Bohemian Dress',
        price: 74.99,
        description: 'Free-spirited bohemian dress with modern boho chic style and flowing fabric 🌻🕊️',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🌈'
    },
    {
        _id: '43',
        name: '💎 Sequin Party Dress',
        price: 149.99,
        description: 'Glamorous sequin dress that sparkles under lights - perfect for special occasions ✨🎉',
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1566479179817-c0ae29273eef?w=400&h=400&fit=crop',
        featured: true,
        emoji: '💎'
    },
    {
        _id: '44',
        name: '📱 Samsung Galaxy S24',
        price: 899.99,
        description: 'Latest Samsung flagship with AI features and stunning display 🤖✨',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
        featured: true,
        emoji: '📱'
    },
    {
        _id: '45',
        name: '🖥️ 4K Gaming Monitor',
        price: 399.99,
        description: 'Ultra-wide 4K monitor with 144Hz refresh rate for gaming and work 🎮💻',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🖥️'
    },
    {
        _id: '46',
        name: '🔋 Wireless Charger',
        price: 49.99,
        description: 'Fast wireless charging pad compatible with all Qi-enabled devices ⚡🔌',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1609592806787-3d9c7d5b7e7e?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🔋'
    },
    {
        _id: '47',
        name: '📺 Smart TV 55"',
        price: 699.99,
        description: '55-inch 4K Smart TV with HDR and streaming apps built-in 🎥🏠',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop',
        featured: true,
        emoji: '📺'
    },
    {
        _id: '48',
        name: '🎙️ USB Microphone',
        price: 129.99,
        description: 'Professional USB microphone for podcasting and streaming 🎤📻',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🎙️'
    },
    {
        _id: '49',
        name: '🔌 Power Bank 20000mAh',
        price: 39.99,
        description: 'High-capacity portable charger with fast charging and multiple ports 🔋⚡',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1609592806787-3d9c7d5b7e7e?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🔌'
    },
    {
        _id: '50',
        name: '💻 Gaming Laptop',
        price: 1299.99,
        description: 'High-performance gaming laptop with RTX graphics and RGB keyboard 🎮✨',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop',
        featured: true,
        emoji: '💻'
    },
    {
        _id: '51',
        name: '🔊 Soundbar',
        price: 199.99,
        description: 'Premium soundbar with subwoofer for immersive home theater experience 🎥🔊',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🔊'
    },
    {
        _id: '52',
        name: '🏃 Running Shoes',
        price: 129.99,
        description: 'Professional running shoes with advanced cushioning and breathable design 🏃‍♂️💫',
        category: 'Sports & Fitness',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🏃'
    },
    {
        _id: '53',
        name: '🧘 Yoga Mat',
        price: 49.99,
        description: 'Premium non-slip yoga mat with alignment guides for perfect poses 🧘‍♀️✨',
        category: 'Sports & Fitness',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🧘'
    },
    {
        _id: '54',
        name: '🏋️ Resistance Bands Set',
        price: 34.99,
        description: 'Complete resistance bands set for strength training and rehabilitation 💪🌈',
        category: 'Sports & Fitness',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🏋️'
    },
    {
        _id: '55',
        name: '🚴 Exercise Bike',
        price: 599.99,
        description: 'Indoor cycling bike with digital display and adjustable resistance 🚴‍♀️📊',
        category: 'Sports & Fitness',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🚴'
    },
    {
        _id: '56',
        name: '🎾 Tennis Racket',
        price: 89.99,
        description: 'Professional tennis racket with carbon fiber frame for power and control 🎾⚡',
        category: 'Sports & Fitness',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🎾'
    },
    {
        _id: '57',
        name: '💄 Makeup Palette',
        price: 79.99,
        description: 'Professional eyeshadow palette with 24 vibrant colors for stunning looks 🌈✨',
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
        featured: true,
        emoji: '💄'
    },
    {
        _id: '58',
        name: '🧴 Face Moisturizer',
        price: 45.99,
        description: 'Hydrating face moisturizer with SPF 30 and anti-aging ingredients ☀️🌿',
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🧴'
    },
    {
        _id: '59',
        name: '💅 Hair Straightener',
        price: 89.99,
        description: 'Ceramic hair straightener with temperature control for salon-quality results 🔥✨',
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
        featured: false,
        emoji: '💅'
    },
    {
        _id: '60',
        name: '💄 Lipstick Set',
        price: 39.99,
        description: 'Matte lipstick collection with 6 trending shades for every occasion 💋🌹',
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
        featured: true,
        emoji: '💄'
    },
    {
        _id: '61',
        name: '🧴 Facial Cleanser',
        price: 24.99,
        description: 'Gentle foaming facial cleanser for all skin types with natural extracts 🌿💧',
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🧴'
    },
    {
        _id: '62',
        name: '🍳 Cast Iron Skillet',
        price: 69.99,
        description: 'Pre-seasoned cast iron skillet perfect for searing, baking, and frying 🔥🍖',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🍳'
    },
    {
        _id: '63',
        name: '🔪 Knife Set',
        price: 149.99,
        description: 'Professional chef knife set with wooden block and sharpening steel 🔪🍖',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🔪'
    },
    {
        _id: '64',
        name: '🍽️ Dinnerware Set',
        price: 89.99,
        description: '16-piece ceramic dinnerware set with plates, bowls, and mugs 🍽️✨',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🍽️'
    },
    {
        _id: '65',
        name: '🥤 Stand Mixer',
        price: 299.99,
        description: 'Heavy-duty stand mixer with multiple attachments for baking and cooking 🍰💪',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        featured: true,
        emoji: '🥤'
    },
    {
        _id: '66',
        name: '🍵 Electric Kettle',
        price: 49.99,
        description: 'Stainless steel electric kettle with temperature control and auto shut-off ☕⚡',
        category: 'Home & Kitchen',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
        featured: false,
        emoji: '🍵'
    }
];

// Mock API function to simulate backend
function mockFetchProducts(filters = {}) {
    let filteredProducts = [...sampleProducts];
    
    // Apply filters
    if (filters.category) {
        filteredProducts = filteredProducts.filter(p => p.category === filters.category);
    }
    
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    
    if (filters.minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(filters.minPrice));
    }
    
    if (filters.maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(filters.maxPrice));
    }
    
    if (filters.featured === 'true') {
        filteredProducts = filteredProducts.filter(p => p.featured);
    }
    
    return Promise.resolve(filteredProducts);
}

function mockFetchProduct(id) {
    const product = sampleProducts.find(p => p._id === id);
    return Promise.resolve(product || null);
}