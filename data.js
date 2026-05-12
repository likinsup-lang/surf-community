// Mock Data - 浪人社区

const MOCK = {
  // 招式定义
  tricks: [
    { id: 1, name: '正脚AIR', nameEn: 'Front AIR', score: 1, icon: 'fa-wind', count: 328 },
    { id: 2, name: '反脚AIR', nameEn: 'Back AIR', score: 1, icon: 'fa-wind', count: 285 },
    { id: 3, name: '池边正脚跳发', nameEn: 'Front Side Pop', score: 1.5, icon: 'fa-arrow-up', count: 210 },
    { id: 4, name: '池边反脚跳发', nameEn: 'Back Side Pop', score: 1.5, icon: 'fa-arrow-up', count: 198 },
    { id: 5, name: '蹲转FS360', nameEn: 'Crouch FS 360', score: 2, icon: 'fa-sync-alt', count: 156 },
    { id: 6, name: '蹲转BS360', nameEn: 'Crouch BS 360', score: 2, icon: 'fa-sync-alt', count: 142 },
    { id: 7, name: '站转FS360', nameEn: 'Stand FS 360', score: 3, icon: 'fa-redo', count: 98 },
    { id: 8, name: '站转BS360', nameEn: 'Stand BS 360', score: 3, icon: 'fa-redo', count: 87 },
    { id: 9, name: 'AIR FS360', nameEn: 'Air FS 360', score: 5, icon: 'fa-rocket', count: 52 },
    { id: 10, name: 'AIR BS360', nameEn: 'Air BS 360', score: 5, icon: 'fa-rocket', count: 45 },
    { id: 11, name: 'shuvit180', nameEn: 'Shuvit 180', score: 5, icon: 'fa-arrows-alt', count: 38 },
    { id: 12, name: 'shuvit360', nameEn: 'Shuvit 360', score: 10, icon: 'fa-star', count: 15 },
  ],

  // 玩家排名
  players: [
    { id: 1, name: '浪人小王', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang', score: 42.5, tricks: 8, city: '北京', topTrick: 'shuvit360' },
    { id: 2, name: '冲浪阿杰', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jie', score: 38, tricks: 9, city: '深圳', topTrick: 'AIR BS360' },
    { id: 3, name: 'WaterGirl', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=girl', score: 35.5, tricks: 7, city: '上海', topTrick: '站转FS360' },
    { id: 4, name: '浪尖舞者', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dancer', score: 31, tricks: 10, city: '成都', topTrick: 'AIR FS360' },
    { id: 5, name: 'OceanLin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ocean', score: 28, tricks: 6, city: '广州', topTrick: '蹲转BS360' },
    { id: 6, name: '板上飞人', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=board', score: 25.5, tricks: 8, city: '杭州', topTrick: 'shuvit180' },
    { id: 7, name: 'WaveHunter', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hunter', score: 22, tricks: 5, city: '北京', topTrick: '站转BS360' },
    { id: 8, name: '浪花少年', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=flower', score: 19.5, tricks: 7, city: '重庆', topTrick: '池边正脚跳发' },
    { id: 9, name: 'SurfMaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=master', score: 17, tricks: 6, city: '武汉', topTrick: '蹲转FS360' },
    { id: 10, name: '海风少年', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wind', score: 15, tricks: 5, city: '厦门', topTrick: '反脚AIR' },
    { id: 11, name: 'BoardFlip', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=flip', score: 13.5, tricks: 4, city: '南京', topTrick: '正脚AIR' },
    { id: 12, name: '浪迹天涯', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tianya', score: 12, tricks: 6, city: '青岛', topTrick: '池边反脚跳发' },
    { id: 13, name: 'RideWave', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ride', score: 10, tricks: 3, city: '长沙', topTrick: '正脚AIR' },
    { id: 14, name: '踏浪而行', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=walk', score: 8.5, tricks: 4, city: '天津', topTrick: '反脚AIR' },
    { id: 15, name: 'FlowRider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=flow', score: 7, tricks: 3, city: '西安', topTrick: '正脚AIR' },
  ],

  // 冲浪公园
  parks: [
    { id: 1, name: 'SURFPARK 深水冲浪公园', city: '北京', address: '北京市朝阳区东四环中路189号华贸中心', img: 'https://images.unsplash.com/photo-1502680390548-bdbac40e4a95?w=400&h=300&fit=crop&q=80' },
    { id: 2, name: 'SURFPARK 丰台店', city: '北京', address: '北京市丰台区南四环西路128号院', img: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=400&h=300&fit=crop&q=80' },
    { id: 3, name: 'Back to Sea 有浪岛', city: '北京', address: '北京市通州区运河东大街62号', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop&q=80' },
    { id: 4, name: '浪上冲浪馆', city: '上海', address: '上海市浦东新区世博大道1368号', img: 'https://images.unsplash.com/photo-1455729552457-5c322b382024?w=400&h=300&fit=crop&q=80' },
    { id: 5, name: 'FlowRider 冲浪俱乐部', city: '深圳', address: '深圳市南山区科技园南区深南大道9966号', img: 'https://images.unsplash.com/photo-1505459346830-44ec4f4af10a?w=400&h=300&fit=crop&q=80' },
    { id: 6, name: '浪花朵朵冲浪馆', city: '成都', address: '成都市高新区天府大道北段1700号', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&h=300&fit=crop&q=80' },
    { id: 7, name: 'WavePool 冲浪公园', city: '广州', address: '广州市天河区珠江新城花城大道85号', img: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=400&h=300&fit=crop&q=80' },
    { id: 8, name: '城市浪人冲浪馆', city: '杭州', address: '杭州市滨江区江南大道3880号', img: 'https://images.unsplash.com/photo-1517699418036-fb5d179fef0c?w=400&h=300&fit=crop&q=80' },
    { id: 9, name: 'BlueWave 蓝浪冲浪', city: '重庆', address: '重庆市渝北区新溉大道2号', img: 'https://images.unsplash.com/photo-1468413253725-0d5181091126?w=400&h=300&fit=crop&q=80' },
    { id: 10, name: '浪里冲浪俱乐部', city: '武汉', address: '武汉市洪山区关山大道369号', img: 'https://images.unsplash.com/photo-1604839379219-6871b4d4a4a5?w=400&h=300&fit=crop&q=80' },
    { id: 11, name: 'SurfCity 冲浪城', city: '厦门', address: '厦门市思明区环岛东路1697号', img: 'https://images.unsplash.com/photo-1544840494-d0e48b117320?w=400&h=300&fit=crop&q=80' },
    { id: 12, name: '极限冲浪运动中心', city: '南京', address: '南京市建邺区河西大街198号', img: 'https://images.unsplash.com/photo-1537519646099-335112f03225?w=400&h=300&fit=crop&q=80' },
  ],

  // 照片墙
  photos: [
    { id: 1, user: '浪人小王', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang', img: 'https://images.unsplash.com/photo-1502680390548-bdbac40e4a95?w=400&h=500&fit=crop', likes: 128 },
    { id: 2, user: 'WaterGirl', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=girl', img: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?w=400&h=350&fit=crop', likes: 256 },
    { id: 3, user: '冲浪阿杰', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jie', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=450&fit=crop', likes: 89 },
    { id: 4, user: '浪尖舞者', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dancer', img: 'https://images.unsplash.com/photo-1455729552457-5c322b382024?w=400&h=550&fit=crop', likes: 342 },
    { id: 5, user: 'OceanLin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ocean', img: 'https://images.unsplash.com/photo-1505459346830-44ec4f4af10a?w=400&h=400&fit=crop', likes: 167 },
    { id: 6, user: '板上飞人', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=board', img: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=400&h=480&fit=crop', likes: 203 },
    { id: 7, user: 'WaveHunter', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hunter', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&h=380&fit=crop', likes: 145 },
    { id: 8, user: '浪花少年', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=flower', img: 'https://images.unsplash.com/photo-1517699418036-fb5d179fef0c?w=400&h=420&fit=crop', likes: 91 },
  ],

  // 教学视频
  videos: [
    { id: 1, title: '室内冲浪入门：第一次站上冲浪池', desc: '零基础新手必看，从姿势到平衡的完整教学', url: '', cover: '', views: 12500, duration: '8:30', level: '入门' },
    { id: 2, title: '冲浪基本功：如何保持平衡', desc: '重心控制、站姿调整、核心力量训练方法', url: '', cover: '', views: 8900, duration: '6:15', level: '入门' },
    { id: 3, title: '正脚AIR技巧详解', desc: '分解动作教学，从起跳到落地的完整要点', url: '', cover: '', views: 5600, duration: '10:20', level: '进阶' },
    { id: 4, title: '360旋转入门到精通', desc: '蹲转和站转360的发力技巧和练习方法', url: '', cover: '', views: 4200, duration: '12:45', level: '进阶' },
    { id: 5, title: '冲浪安全须知与常见受伤预防', desc: '室内冲浪运动安全知识，保护自己从了解开始', url: '', cover: '', views: 6800, duration: '5:00', level: '必看' },
    { id: 6, title: '高级招式：shuvit系列教学', desc: 'shuvit180和shuvit360的动作拆解与进阶训练', url: '', cover: '', views: 3100, duration: '15:00', level: '高级' },
  ],

  // 二手交易
  market: [
    { id: 1, title: 'Billabong 3/2mm 冲浪湿衣 男款L码', price: 450, originalPrice: 1200, img: 'https://images.unsplash.com/photo-1548351791-4ec33a12e051?w=400&h=400&fit=crop&q=80', user: '浪人小王', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang', city: '北京', condition: '9成新' },
    { id: 2, title: '室内冲浪板 Flowboard 42寸', price: 800, originalPrice: 2200, img: 'https://images.unsplash.com/photo-1537519646099-335112f03225?w=400&h=400&fit=crop&q=80', user: '冲浪阿杰', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jie', city: '深圳', condition: '8成新' },
    { id: 3, title: 'Rip Curl 冲浪防磨衣 女款M码', price: 180, originalPrice: 500, img: 'https://images.unsplash.com/photo-1619707282084-b63b3336f5ef?w=400&h=400&fit=crop&q=80', user: 'WaterGirl', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=girl', city: '上海', condition: '95新' },
    { id: 4, title: '冲浪蜡 Surf Wax 一盒12块', price: 35, originalPrice: 60, img: 'https://images.unsplash.com/photo-1551524358-f34c0214781d?w=400&h=400&fit=crop&q=80', user: '浪尖舞者', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dancer', city: '成都', condition: '全新' },
    { id: 5, title: 'O\'Neill 冲浪鞋套 42码', price: 120, originalPrice: 350, img: 'https://images.unsplash.com/photo-1493224533326-630c89563300?w=400&h=400&fit=crop&q=80', user: 'OceanLin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ocean', city: '广州', condition: '9成新' },
    { id: 6, title: '冲浪头盔 Gath 安全头盔', price: 280, originalPrice: 680, img: 'https://images.unsplash.com/photo-1537174621888-eba6137cf6c9?w=400&h=400&fit=crop&q=80', user: '板上飞人', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=board', city: '杭州', condition: '8成新' },
  ],
};
