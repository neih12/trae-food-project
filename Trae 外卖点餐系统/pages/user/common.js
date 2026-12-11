// 公共函数库 - 外卖点餐系统

// 存储相关函数
function setData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getData(key, defaultValue = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

function removeData(key) {
    localStorage.removeItem(key);
}

// 用户相关函数
function getCurrentUser() {
    return getData('currentUser', null);
}

function setCurrentUser(user) {
    setData('currentUser', user);
}

function getFavorites() {
    const user = getCurrentUser();
    if (!user) return [];
    return getData(`favorites_${user.id}`, []);
}

function requireLogin() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// 登录函数
function login(usernameOrPhone, password) {
    let users = getData('users', []);
    
    const user = users.find(u => 
        (u.username === usernameOrPhone || u.phone === usernameOrPhone) && u.password === password
    );
    
    if (user) {
        const { password: _, ...userInfo } = user;
        setCurrentUser(userInfo);
        sessionStorage.setItem('currentUser', JSON.stringify(userInfo));
        return { success: true, user: userInfo };
    }
    
    // 如果没有找到用户，允许注册新用户（演示用）
    const newUser = {
        id: 'user_' + Date.now(),
        username: usernameOrPhone,
        phone: /^1[3-9]\d{9}$/.test(usernameOrPhone) ? usernameOrPhone : null,
        password: password,
        avatar: null,
        createTime: new Date().toISOString()
    };
    
    users.push(newUser);
    setData('users', users);
    
    const { password: pw, ...userInfo } = newUser;
    setCurrentUser(userInfo);
    sessionStorage.setItem('currentUser', JSON.stringify(userInfo));
    
    return { success: true, user: userInfo };
}

// 退出登录
function logout() {
    removeData('currentUser');
    sessionStorage.removeItem('currentUser');
    
    const users = getData('users', []);
    users.forEach(u => {
        removeData(`cart_${u.id}`);
        removeData(`favorites_${u.id}`);
        removeData(`history_${u.id}`);
    });
}

// 渲染导航栏
function renderHeader(activePage = 'home') {
    const user = getCurrentUser();
    const isLoggedIn = !!user;
    
    const navItems = [
        { id: 'home', label: '首页', href: '../index.html' },
        { id: 'menu', label: '菜品大全', href: '../menu/dish-list.html' },
        { id: 'cart', label: '购物车', href: '../cart/shopping-cart.html' },
        { id: 'user', label: '会员中心', href: 'member.html' }
    ];
    
    let navHtml = '';
    navItems.forEach(item => {
        navHtml += `<a href="${item.href}" class="nav-item ${item.id === activePage ? 'active' : ''}">${item.label}</a>`;
    });
    
    let userSection = `
        <a href="login.html" class="user-btn">
            <i class="fa fa-user"></i>
            <span>登录/注册</span>
        </a>
    `;
    
    if (isLoggedIn) {
        userSection = `
            <div class="user-dropdown" id="user-dropdown">
                <div class="user-info" onclick="toggleUserMenu()">
                    <div class="user-avatar">${user.username.charAt(0).toUpperCase()}</div>
                    <span>${user.username}</span>
                    <i class="fa fa-caret-down"></i>
                </div>
                <div class="dropdown-menu" id="dropdown-menu">
                    <a href="member.html" class="dropdown-item">
                        <i class="fa fa-user"></i> 会员中心
                    </a>
                    <a href="order-list.html" class="dropdown-item">
                        <i class="fa fa-list"></i> 我的订单
                    </a>
                    <hr>
                    <a href="javascript:void(0)" class="dropdown-item logout-btn" onclick="handleLogout()">
                        <i class="fa fa-sign-out"></i> 退出登录
                    </a>
                </div>
            </div>
        `;
    }
    
    const headerHtml = `
        <header class="header">
            <div class="nav-container">
                <a href="../index.html" class="logo">
                    <i class="fa fa-utensils"></i>
                    <span>美味餐厅</span>
                </a>
                <nav class="nav-menu">
                    ${navHtml}
                </nav>
                <div class="nav-right">
                    <a href="../cart/shopping-cart.html" class="cart-btn">
                        <i class="fa fa-shopping-cart"></i>
                        <span class="cart-badge" id="cart-badge"></span>
                    </a>
                    ${userSection}
                    <div class="mobile-menu-btn" onclick="toggleMobileMenu()">
                        <i class="fa fa-bars"></i>
                    </div>
                </div>
            </div>
            <nav class="mobile-nav" id="mobile-nav">
                <a href="../index.html" class="mobile-nav-item ${activePage === 'home' ? 'active' : ''}">首页</a>
                <a href="../menu/dish-list.html" class="mobile-nav-item">菜品大全</a>
                <a href="../cart/shopping-cart.html" class="mobile-nav-item">购物车</a>
                <a href="member.html" class="mobile-nav-item">会员中心</a>
                ${isLoggedIn ? `<a href="javascript:void(0)" onclick="handleLogout()">退出登录</a>` : `<a href="login.html">登录/注册</a>`}
            </nav>
        </header>
    `;
    
    document.write(headerHtml);
    
    setTimeout(() => {
        updateCartBadge();
    }, 100);
}

// 渲染底部
function renderFooter() {
    const footerHtml = `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col">
                        <h3>关于我们</h3>
                        <p>美味餐厅创立于2010年，始终秉持着"用心烹饪，用爱服务"的理念，为顾客提供最优质的美食和最贴心的服务。</p>
                    </div>
                    <div class="footer-col">
                        <h3>快速链接</h3>
                        <a href="../index.html">首页</a>
                        <a href="../menu/dish-list.html">菜品大全</a>
                        <a href="../environment/environment.html">餐厅环境</a>
                        <a href="../about/about.html">关于我们</a>
                    </div>
                    <div class="footer-col footer-contact">
                        <h3>联系方式</h3>
                        <p><i class="fa fa-phone"></i> 400-888-8888</p>
                        <p><i class="fa fa-envelope"></i> service@delicious.com</p>
                        <p><i class="fa fa-clock-o"></i> 营业时间：10:00 - 22:00</p>
                    </div>
                    <div class="footer-col footer-contact">
                        <h3>餐厅地址</h3>
                        <p><i class="fa fa-map-marker"></i> 上海市浦东新区美食街88号</p>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2024 美味餐厅 版权所有 | 沪ICP备12345678号</p>
                </div>
            </div>
        </footer>
    `;
    
    document.write(footerHtml);
}

// 更新购物车徽章
function updateCartBadge() {
    const user = getCurrentUser();
    if (!user) {
        const cart = getData('cart', []);
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        updateBadge(count);
        return;
    }
    
    const cart = getData(`cart_${user.id}`, []);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    updateBadge(count);
}

function updateBadge(count) {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

// 处理退出登录
function handleLogout() {
    if (!confirm('确定要退出登录吗？')) {
        return;
    }
    
    logout();
    
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 500);
}

// 切换用户菜单
function toggleUserMenu() {
    const menu = document.getElementById('dropdown-menu');
    if (menu) {
        menu.classList.toggle('show');
    }
}

// 切换移动端菜单
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-nav');
    if (menu) {
        menu.classList.toggle('show');
    }
}

// Toast 提示函数
function showToast(message, type = 'info') {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// 初始化测试用户
function initTestUsers() {
    let users = getData('users', []);
    
    const testUserExists = users.some(u => u.username === 'user123' || u.phone === '13800138000');
    
    if (!testUserExists) {
        const testUser = {
            id: 'user_test',
            username: 'user123',
            phone: '13800138000',
            password: '123456',
            avatar: null,
            createTime: new Date().toISOString()
        };
        users.push(testUser);
        setData('users', users);
    }
}

// 点击页面其他地方关闭菜单
document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('user-dropdown');
    const menu = document.getElementById('dropdown-menu');
    
    if (dropdown && menu && !dropdown.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// 存储事件监听（跨标签页同步）
window.addEventListener('storage', function(e) {
    if (e.key === 'currentUser') {
        window.location.reload();
    }
});
