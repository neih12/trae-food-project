
// ==================== Mock Data ====================

const MOCK_DATA = {
    // 菜品数据
    dishes: [
        {
            id: 'd1',
            name: '招牌红烧肉',
            category: 'hot',
            price: 58,
            originalPrice: 68,
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
            description: '选用优质五花肉，经传统工艺秘制而成，肥而不腻，入口即化。',
            rating: 4.8,
            sales: 2341,
            tags: ['招牌', '热销'],
            flavors: ['不辣', '微辣', '中辣']
        },
        {
            id: 'd2',
            name: '糖醋排骨',
            category: 'hot',
            price: 48,
            originalPrice: 56,
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
            description: '外酥里嫩，酸甜适口，经典家常菜，老少皆宜。',
            rating: 4.7,
            sales: 1890,
            tags: ['招牌', '酸甜'],
            flavors: ['酸甜', '不辣']
        },
        {
            id: 'd3',
            name: '扬州炒饭',
            category: 'main',
            price: 32,
            originalPrice: 38,
            image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400',
            description: '粒粒分明，香气扑鼻，配料丰富，营养均衡。',
            rating: 4.6,
            sales: 3210,
            tags: ['主食', '经典'],
            flavors: ['不辣', '微辣']
        },
        {
            id: 'd4',
            name: '蟹黄汤包',
            category: 'main',
            price: 68,
            originalPrice: 78,
            image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400',
            description: '皮薄馅大，汤汁鲜美，蟹黄浓郁，回味无穷。',
            rating: 4.9,
            sales: 1560,
            tags: ['特色', '推荐'],
            flavors: ['不辣']
        },
        {
            id: 'd5',
            name: '麻婆豆腐',
            category: 'hot',
            price: 28,
            originalPrice: 32,
            image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400',
            description: '麻辣鲜香，嫩滑可口，川菜经典代表。',
            rating: 4.5,
            sales: 2890,
            tags: ['川菜', '麻辣'],
            flavors: ['微辣', '中辣', '特辣']
        },
        {
            id: 'd6',
            name: '宫保鸡丁',
            category: 'hot',
            price: 38,
            originalPrice: 45,
            image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
            description: '鸡肉鲜嫩，花生香脆，辣中带甜，风味独特。',
            rating: 4.7,
            sales: 2100,
            tags: ['经典', '下饭菜'],
            flavors: ['微辣', '中辣']
        },
        {
            id: 'd7',
            name: '炸鸡翅',
            category: 'snack',
            price: 25,
            originalPrice: 30,
            image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400',
            description: '外酥里嫩，金黄诱人，香气四溢。',
            rating: 4.6,
            sales: 4560,
            tags: ['小食', '热销'],
            flavors: ['原味', '香辣', '蒜香']
        },
        {
            id: 'd8',
            name: '珍珠奶茶',
            category: 'drink',
            price: 18,
            originalPrice: 22,
            image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400',
            description: '精选优质红茶，奶香浓郁，Q弹珍珠，回味无穷。',
            rating: 4.6,
            sales: 5230,
            tags: ['饮品', '热销'],
            flavors: ['正常糖', '半糖', '少糖', '无糖']
        },
        {
            id: 'd9',
            name: '芒果冰沙',
            category: 'drink',
            price: 25,
            originalPrice: 30,
            image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400',
            description: '新鲜芒果，冰爽细腻，夏日清凉首选。',
            rating: 4.7,
            sales: 2890,
            tags: ['夏日', '清凉'],
            flavors: ['正常冰', '少冰', '去冰']
        },
        {
            id: 'd10',
            name: '薯条拼盘',
            category: 'snack',
            price: 22,
            originalPrice: 26,
            image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
            description: '金黄酥脆，配上番茄酱，美味难挡。',
            rating: 4.5,
            sales: 3450,
            tags: ['小食', '经典'],
            flavors: ['原味', '番茄味']
        },
        {
            id: 'd11',
            name: '牛肉面',
            category: 'main',
            price: 35,
            originalPrice: 40,
            image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400',
            description: '汤鲜味美，牛肉软烂，营养丰富。',
            rating: 4.7,
            sales: 2670,
            tags: ['主食', '推荐'],
            flavors: ['不辣', '微辣', '香辣']
        },
        {
            id: 'd12',
            name: '柠檬茶',
            category: 'drink',
            price: 15,
            originalPrice: 18,
            image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
            description: '新鲜柠檬，清爽解腻，酸甜可口。',
            rating: 4.6,
            sales: 4120,
            tags: ['饮品', '清爽'],
            flavors: ['正常糖', '半糖', '少糖', '无糖']
        }
    ],

    // 分类信息
    categories: [
        { id: 'all', name: '全部' },
        { id: 'hot', name: '热销' },
        { id: 'main', name: '主食' },
        { id: 'snack', name: '小食' },
        { id: 'drink', name: '饮品' }
    ],

    // 公告数据
    announcements: [
        {
            id: 'a1',
            title: '五一劳动节优惠活动',
            content: '五一劳动节期间（5月1日-5月7日），全场菜品8.5折优惠！更有满减活动：满100减20，满200减50，满300减80。欢迎新老顾客光临品尝！',
            createTime: '2024-04-28 10:00:00',
            author: '管理员'
        },
        {
            id: 'a2',
            title: '新菜品上市公告',
            content: '本店推出多款新菜品：蟹黄汤包、蒜蓉蒸虾、芒果冰沙等，欢迎各位顾客前来品尝！新菜品上市期间享受尝鲜价优惠。',
            createTime: '2024-04-20 14:30:00',
            author: '厨师长'
        },
        {
            id: 'a3',
            title: '会员积分双倍活动',
            content: '即日起至5月31日，会员消费享受积分双倍！积分可用于兑换优惠券和免费菜品。更多优惠活动请关注店铺公告。',
            createTime: '2024-04-15 09:00:00',
            author: '会员部'
        }
    ],

    // 厨师数据
    chefs: [
        {
            id: 'c1',
            name: '张大师',
            title: '行政总厨',
            avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=200',
            specialty: '擅长粤菜、海鲜料理',
            experience: '30年厨龄',
            description: '国家高级烹饪师，曾获多项烹饪大赛金奖'
        },
        {
            id: 'c2',
            name: '李师傅',
            title: '主厨',
            avatar: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=200',
            specialty: '擅长川菜、湘菜',
            experience: '20年厨龄',
            description: '精通麻辣鲜香，对传统菜系有独到见解'
        },
        {
            id: 'c3',
            name: '王大厨',
            title: '面点师',
            avatar: 'https://images.unsplash.com/photo-1583394293214-28ez99a7e95d?w=200',
            specialty: '擅长各类面点、小吃',
            experience: '25年厨龄',
            description: '中式面点大师，手工制作各类精美点心'
        },
        {
            id: 'c4',
            name: '陈师傅',
            title: '冷菜师',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
            specialty: '擅长冷菜、拼盘',
            experience: '18年厨龄',
            description: '刀工精湛，作品兼具美观与美味'
        }
    ],

    // 餐厅环境图片
    environmentImages: [
        { id: 'e1', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600', title: '大厅环境' },
        { id: 'e2', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600', title: '包厢环境' },
        { id: 'e3', url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600', title: '用餐区' },
        { id: 'e4', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600', title: '开放式厨房' },
        { id: 'e5', url: 'https://images.unsplash.com/photo-1574936360841-e44507513952?w=600', title: '吧台' },
        { id: 'e6', url: 'https://images.unsplash.com/photo-1521018611669-93999684d0e4?w=600', title: '休息区' }
    ],

    // 轮播图数据
    carouselSlides: [
        {
            id: 's1',
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200',
            title: '用心烹饪，美味传承',
            subtitle: '三十年匠心品质，只为您的满意'
        },
        {
            id: 's2',
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200',
            title: '精选食材，品质保证',
            subtitle: '每日新鲜采购，确保食品安全'
        },
        {
            id: 's3',
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200',
            title: '舒适环境，惬意体验',
            subtitle: '精致装修，贴心服务，宾至如归'
        }
    ]
};

// 初始化数据到localStorage
function initMockData() {
    if (!localStorage.getItem('dishes')) {
        localStorage.setItem('dishes', JSON.stringify(MOCK_DATA.dishes));
    }
    if (!localStorage.getItem('announcements')) {
        localStorage.setItem('announcements', JSON.stringify(MOCK_DATA.announcements));
    }
    if (!localStorage.getItem('chefs')) {
        localStorage.setItem('chefs', JSON.stringify(MOCK_DATA.chefs));
    }
    if (!localStorage.getItem('environmentImages')) {
        localStorage.setItem('environmentImages', JSON.stringify(MOCK_DATA.environmentImages));
    }
    if (!localStorage.getItem('carouselSlides')) {
        localStorage.setItem('carouselSlides', JSON.stringify(MOCK_DATA.carouselSlides));
    }
    if (!localStorage.getItem('categories')) {
        localStorage.setItem('categories', JSON.stringify(MOCK_DATA.categories));
    }
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// 获取数据
function getMockData() {
    return {
        dishes: JSON.parse(localStorage.getItem('dishes')) || MOCK_DATA.dishes,
        announcements: JSON.parse(localStorage.getItem('announcements')) || MOCK_DATA.announcements,
        chefs: JSON.parse(localStorage.getItem('chefs')) || MOCK_DATA.chefs,
        environmentImages: JSON.parse(localStorage.getItem('environmentImages')) || MOCK_DATA.environmentImages,
        carouselSlides: JSON.parse(localStorage.getItem('carouselSlides')) || MOCK_DATA.carouselSlides,
        categories: JSON.parse(localStorage.getItem('categories')) || MOCK_DATA.categories
    };
}

