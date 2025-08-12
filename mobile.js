// 初始菜单数据（价格调整到1元以下）
let menuItems = [
    {
        id: 1,
        name: "爱心煎蛋",
        price: 0.50,
        description: "心形煎蛋，充满爱意的早餐"
    },
    {
        id: 2,
        name: "草莓饼干",
        price: 0.80,
        description: "新鲜草莓制作的美味饼干"
    },
    {
        id: 3,
        name: "巧克力慕斯",
        price: 0.90,
        description: "丝滑巧克力慕斯蛋糕"
    },
    {
        id: 4,
        name: "水果沙拉",
        price: 0.75,
        description: "新鲜时令水果搭配"
    },
    {
        id: 5,
        name: "奶香小馒头",
        price: 0.30,
        description: "松软香甜的小馒头"
    },
    {
        id: 6,
        name: "蜂蜜柚子茶",
        price: 0.60,
        description: "温润去燥的蜂蜜柚子茶"
    },
    {
        id: 7,
        name: "爱心便当",
        price: 0.95,
        description: "精心搭配的情侣便当"
    },
    {
        id: 8,
        name: "彩虹糖果",
        price: 0.20,
        description: "五彩缤纷的甜蜜糖果"
    }
];

// 点餐篮
let orderItems = [];

// DOM元素
const menuGrid = document.getElementById('menu-grid');
const orderItemsContainer = document.getElementById('order-items');
const totalPriceElement = document.getElementById('total-price');
const addDishBtn = document.getElementById('add-dish-btn');
const addDishModal = document.getElementById('add-dish-modal');
const closeModal = document.querySelector('.close-modal');
const addDishForm = document.getElementById('add-dish-form');
const cancelAddDish = document.getElementById('cancel-add-dish');
const dishImageInput = document.getElementById('dish-image');
const imagePreview = document.getElementById('image-preview');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutClose = document.querySelector('.checkout-close');
const checkoutItems = document.getElementById('checkout-items');
const checkoutTotalPrice = document.getElementById('checkout-total-price');
const cancelCheckout = document.getElementById('cancel-checkout');
const confirmCheckout = document.getElementById('confirm-checkout');

// 图片预览功能
let selectedImage = null;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    renderMenu();
    renderOrder();
    setupEventListeners();
});

// 设置事件监听器
function setupEventListeners() {
    // 添加菜品按钮
    addDishBtn.addEventListener('click', () => {
        addDishModal.style.display = 'block';
    });
    
    // 关闭模态框
    closeModal.addEventListener('click', () => {
        resetForm();
        addDishModal.style.display = 'none';
    });
    
    cancelAddDish.addEventListener('click', () => {
        resetForm();
        addDishModal.style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', (event) => {
        if (event.target === addDishModal) {
            resetForm();
            addDishModal.style.display = 'none';
        }
        if (event.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });
    
    // 图片预览
    dishImageInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                imagePreview.innerHTML = `<img src="${e.target.result}" alt="预览图片">`;
                imagePreview.style.display = 'block';
                selectedImage = e.target.result;
            }
            
            reader.readAsDataURL(this.files[0]);
        }
    });
    
    // 添加菜品表单提交
    addDishForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('dish-name').value;
        const price = parseFloat(document.getElementById('dish-price').value);
        const description = document.getElementById('dish-description').value;
        
        // 生成新的菜品ID
        const newId = menuItems.length > 0 ? Math.max(...menuItems.map(item => item.id)) + 1 : 1;
        
        const newItem = {
            id: newId,
            name,
            price,
            description,
            image: selectedImage
        };
        
        menuItems.push(newItem);
        renderMenu();
        resetForm();
        addDishModal.style.display = 'none';
        
        // 显示添加成功的提示
        showNotification(`成功添加菜品: ${name}`);
    });
    
    // 确认点餐按钮
    checkoutBtn.addEventListener('click', () => {
        if (orderItems.length === 0) {
            showNotification('请先添加菜品到点餐篮');
            return;
        }
        renderCheckout();
        checkoutModal.style.display = 'block';
    });
    
    // 关闭确认点餐模态框
    checkoutClose.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
    });
    
    cancelCheckout.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
    });
    
    // 确认点餐
    confirmCheckout.addEventListener('click', () => {
        showNotification('点餐成功！祝您用餐愉快！');
        // 清空点餐篮
        orderItems = [];
        renderOrder();
        checkoutModal.style.display = 'none';
    });
}

// 重置表单
function resetForm() {
    addDishForm.reset();
    imagePreview.style.display = 'none';
    selectedImage = null;
}

// 渲染菜单
function renderMenu() {
    menuGrid.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        
        // 根据是否有图片显示不同的内容
        const imageContent = item.image ? 
            `<img src="${item.image}" alt="${item.name}">` : 
            `<i class="fas fa-utensils"></i>`;
        
        menuItem.innerHTML = `
            <div class="item-image">
                ${imageContent}
            </div>
            <div class="item-info">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <div class="item-price">¥${item.price.toFixed(2)}</div>
                </div>
                <p class="item-description">${item.description}</p>
                <button class="add-to-order" data-id="${item.id}">
                    添加
                </button>
            </div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
    
    // 添加到点餐篮事件
    document.querySelectorAll('.add-to-order').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            addToOrder(itemId);
        });
    });
}

// 添加到点餐篮
function addToOrder(itemId) {
    const menuItem = menuItems.find(item => item.id === itemId);
    if (!menuItem) return;
    
    const existingItem = orderItems.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        orderItems.push({
            ...menuItem,
            quantity: 1
        });
    }
    
    renderOrder();
    
    // 显示添加成功的提示
    showNotification(`已添加 ${menuItem.name}`);
}

// 渲染点餐篮
function renderOrder() {
    if (orderItems.length === 0) {
        orderItemsContainer.innerHTML = `
            <div class="empty-order">
                <i class="fas fa-shopping-basket fa-3x"></i>
                <p>点餐篮是空的</p>
                <p>添加一些美食吧！</p>
            </div>
        `;
        totalPriceElement.textContent = '¥0.00';
        return;
    }
    
    orderItemsContainer.innerHTML = '';
    
    orderItems.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>¥${item.price.toFixed(2)}</p>
            </div>
            <div class="item-total-price">¥${(item.price * item.quantity).toFixed(2)}</div>
            <div class="quantity-controls">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        orderItemsContainer.appendChild(orderItem);
    });
    
    // 添加数量控制事件
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            updateQuantity(itemId, -1);
        });
    });
    
    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            updateQuantity(itemId, 1);
        });
    });
    
    // 删除项事件
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.dataset.id);
            removeFromOrder(itemId);
        });
    });
    
    // 更新总价
    totalPriceElement.textContent = `¥${calculateTotal().toFixed(2)}`;
}

// 更新数量
function updateQuantity(itemId, change) {
    const item = orderItems.find(item => item.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        orderItems = orderItems.filter(item => item.id !== itemId);
    }
    
    renderOrder();
}

// 从点餐篮删除
function removeFromOrder(itemId) {
    orderItems = orderItems.filter(item => item.id !== itemId);
    renderOrder();
}

// 计算总价
function calculateTotal() {
    return orderItems.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

// 渲染确认点餐页面
function renderCheckout() {
    checkoutItems.innerHTML = '';
    
    orderItems.forEach(item => {
        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'checkout-item';
        checkoutItem.innerHTML = `
            <div>
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-price">¥${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <div>¥${(item.price * item.quantity).toFixed(2)}</div>
        `;
        checkoutItems.appendChild(checkoutItem);
    });
    
    checkoutTotalPrice.textContent = `¥${calculateTotal().toFixed(2)}`;
}

// 显示通知
function showNotification(message) {
    // 移除现有的通知
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 创建新通知
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 3秒后移除通知
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}