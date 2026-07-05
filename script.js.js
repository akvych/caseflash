// ========== ДАННЫЕ ==========
const CASE_TYPES = [
    {
        id: 'flash',
        name: '⚡ Flash Case',
        icon: '⚡',
        price: 50,
        items: [
            { name: 'AK-47 | Flash', quality: 'legendary', icon: '🔫' },
            { name: 'AWP | Lightning', quality: 'mythical', icon: '🎯' },
            { name: 'M4A4 | Storm', quality: 'rare', icon: '🔰' },
            { name: 'USP-S | Thunder', quality: 'uncommon', icon: '🔫' },
            { name: 'Glock-18 | Zap', quality: 'common', icon: '🔫' },
            { name: 'Desert Eagle | Bolt', quality: 'rare', icon: '🔫' },
            { name: 'Knife | Flash', quality: 'ancient', icon: '🗡️' },
            { name: 'Gloves | Lightning', quality: 'mythical', icon: '🧤' },
        ]
    },
    {
        id: 'cyber',
        name: '🤖 Cyber Case',
        icon: '🤖',
        price: 75,
        items: [
            { name: 'AK-47 | Cyber', quality: 'mythical', icon: '🔫' },
            { name: 'M4A1-S | Neon', quality: 'rare', icon: '🔫' },
            { name: 'AWP | Synthwave', quality: 'legendary', icon: '🎯' },
            { name: 'Knife | Cyberblade', quality: 'ancient', icon: '🗡️' },
            { name: 'USP-S | Digital', quality: 'uncommon', icon: '🔫' },
            { name: 'FAMAS | Hologram', quality: 'common', icon: '🔫' },
        ]
    },
    {
        id: 'golden',
        name: '👑 Golden Case',
        icon: '👑',
        price: 150,
        items: [
            { name: 'AK-47 | Gold', quality: 'legendary', icon: '🔫' },
            { name: 'AWP | Golden Dragon', quality: 'ancient', icon: '🎯' },
            { name: 'Knife | Golden', quality: 'ancient', icon: '🗡️' },
            { name: 'M4A4 | Emperor', quality: 'mythical', icon: '🔫' },
            { name: 'Desert Eagle | Pharaoh', quality: 'rare', icon: '🔫' },
            { name: 'Gloves | Royal', quality: 'legendary', icon: '🧤' },
        ]
    },
    {
        id: 'shadow',
        name: '🌑 Shadow Case',
        icon: '🌑',
        price: 100,
        items: [
            { name: 'AWP | Black Widow', quality: 'legendary', icon: '🎯' },
            { name: 'Knife | Shadow', quality: 'mythical', icon: '🗡️' },
            { name: 'AK-47 | Night', quality: 'rare', icon: '🔫' },
            { name: 'USP-S | Phantom', quality: 'uncommon', icon: '🔫' },
            { name: 'M4A4 | Dark', quality: 'common', icon: '🔫' },
        ]
    },
    {
        id: 'diamond',
        name: '💎 Diamond Case',
        icon: '💎',
        price: 250,
        items: [
            { name: 'Knife | Diamond', quality: 'ancient', icon: '🗡️' },
            { name: 'AWP | Crystal', quality: 'legendary', icon: '🎯' },
            { name: 'AK-47 | Ice', quality: 'mythical', icon: '🔫' },
            { name: 'Gloves | Diamond', quality: 'ancient', icon: '🧤' },
            { name: 'M4A1-S | Frost', quality: 'rare', icon: '🔫' },
            { name: 'Desert Eagle | Gem', quality: 'mythical', icon: '🔫' },
            { name: 'USP-S | Shine', quality: 'uncommon', icon: '🔫' },
        ]
    }
];

const QUALITY_ORDER = ['common', 'uncommon', 'rare', 'mythical', 'legendary', 'ancient'];

// ========== СОСТОЯНИЕ ==========
let state = {
    balance: 1000,
    inventory: [],
    openedCases: 0,
    upgradeSlots: []
};

// ========== ЗАГРУЗКА СОСТОЯНИЯ ==========
function loadState() {
    const saved = localStorage.getItem('caseFlashBattle');
    if (saved) {
        try {
            state = JSON.parse(saved);
        } catch (e) {
            console.error('Ошибка загрузки', e);
        }
    }
}

function saveState() {
    localStorage.setItem('caseFlashBattle', JSON.stringify(state));
}

// ========== ОБНОВЛЕНИЕ UI ==========
function updateUI() {
    // Баланс
    document.getElementById('balance').textContent = state.balance;
    document.getElementById('profileBalance').textContent = state.balance;
    document.getElementById('profileOpened').textContent = state.openedCases;
    
    // Редкие предметы
    const rareCount = state.inventory.filter(item => 
        ['legendary', 'ancient'].includes(item.quality)
    ).length;
    document.getElementById('profileRare').textContent = rareCount;
    
    // Общая ценность (примерная)
    const totalValue = state.inventory.reduce((sum, item) => {
        const prices = { common: 10, uncommon: 25, rare: 50, mythical: 100, legendary: 200, ancient: 500 };
        return sum + (prices[item.quality] || 0);
    }, 0);
    document.getElementById('profileValue').textContent = totalValue;
    
    renderCases();
    renderInventory();
    renderUpgradeSlots();
    saveState();
}

// ========== КЕЙСЫ ==========
function renderCases() {
    const grid = document.getElementById('casesGrid');
    grid.innerHTML = CASE_TYPES.map(caseType => `
        <div class="case-card" onclick="openCaseModal('${caseType.id}')">
            <div class="case-icon">${caseType.icon}</div>
            <div class="case-name">${caseType.name}</div>
            <div class="case-items-count">${caseType.items.length} предметов</div>
            <div class="case-footer">
                <span class="case-price">${caseType.price}$</span>
                <button class="open-btn">Открыть</button>
            </div>
        </div>
    `).join('');
}

// ========== ОТКРЫТИЕ КЕЙСА ==========
let currentCaseId = null;

function openCaseModal(caseId) {
    currentCaseId = caseId;
    const caseType = CASE_TYPES.find(c => c.id === caseId);
    if (!caseType) return;
    
    document.getElementById('casePrice').textContent = `Цена: ${caseType.price}$`;
    document.getElementById('caseReveal').innerHTML = `<div class="item-card">🎁</div>`;
    document.getElementById('caseModal').classList.add('open');
}

function closeCaseModal() {
    document.getElementById('caseModal').classList.remove('open');
}

function openCase() {
    const caseType = CASE_TYPES.find(c => c.id === currentCaseId);
    if (!caseType) return;
    
    if (state.balance < caseType.price) {
        alert('❌ Недостаточно средств!');
        return;
    }
    
    state.balance -= caseType.price;
    const item = caseType.items[Math.floor(Math.random() * caseType.items.length)];
    state.inventory.push({ ...item, id: Date.now() + Math.random() });
    state.openedCases++;
    
    // Анимация
    const reveal = document.getElementById('caseReveal');
    reveal.style.transform = 'scale(0.5) rotate(180deg)';
    setTimeout(() => {
        reveal.innerHTML = `
            <div class="item-card" style="border-color: ${getQualityColor(item.quality)}">
                ${item.icon} ${item.name}
                <div style="font-size:14px;margin-top:5px;background:${getQualityColor(item.quality)}20;padding:4px 12px;border-radius:20px;">
                    ${item.quality.toUpperCase()}
                </div>
            </div>
        `;
        reveal.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
    
    updateUI();
}

function getQualityColor(quality) {
    const colors = {
        common: '#5c6b7a',
        uncommon: '#4a7a5c',
        rare: '#2a6a8a',
        mythical: '#8a2a8a',
        legendary: '#d4a00a',
        ancient: '#ff4444'
    };
    return colors[quality] || '#fff';
}

// ========== ИНВЕНТАРЬ ==========
function renderInventory() {
    const grid = document.getElementById('inventoryGrid');
    if (state.inventory.length === 0) {
        grid.innerHTML = '<p style="color:#5a6f84;grid-column:1/-1;text-align:center;padding:40px 0;">Инвентарь пуст. Откройте кейсы!</p>';
        return;
    }
    grid.innerHTML = state.inventory.map(item => `
        <div class="inv-item" onclick="addToUpgrade(${item.id})" title="Кликните, чтобы добавить в апгрейд">
            <div class="item-icon">${item.icon}</div>
            <div class="item-name">${item.name}</div>
            <div class="item-quality quality-${item.quality}">${item.quality}</div>
        </div>
    `).join('');
}

// ========== АПГРЕЙД ==========
function addToUpgrade(itemId) {
    const index = state.inventory.findIndex(i => i.id === itemId);
    if (index === -1) return;
    
    if (state.upgradeSlots.length >= 5) {
        alert('❌ Все слоты для апгрейда заполнены!');
        return;
    }
    
    const item = state.inventory.splice(index, 1)[0];
    state.upgradeSlots.push(item);
    renderInventory();
    renderUpgradeSlots();
    saveState();
}

function renderUpgradeSlots() {
    const slots = document.querySelectorAll('.upgrade-slot');
    slots.forEach((slot, i) => {
        if (i < state.upgradeSlots.length) {
            const item = state.upgradeSlots[i];
            slot.innerHTML = `
                <div class="slot-item">${item.icon}</div>
                <div style="font-size:10px;margin-top:4px;">${item.name}</div>
                <div style="font-size:9px;color:${getQualityColor(item.quality)}">${item.quality}</div>
            `;
            slot.className = 'upgrade-slot filled';
        } else {
            slot.innerHTML = 'Пустой слот';
            slot.className = 'upgrade-slot';
        }
    });
}

function performUpgrade() {
    if (state.upgradeSlots.length < 5) {
        alert('❌ Нужно 5 предметов для апгрейда!');
        return;
    }
    
    // Проверяем, что все предметы одного качества
    const qualities = state.upgradeSlots.map(item => item.quality);
    const allSame = qualities.every(q => q === qualities[0]);
    if (!allSame) {
        alert('❌ Все предметы должны быть одного качества!');
        return;
    }
    
    const currentQuality = qualities[0];
    const currentIndex = QUALITY_ORDER.indexOf(currentQuality);
    if (currentIndex >= QUALITY_ORDER.length - 1) {
        alert('❌ Это максимальное качество!');
        return;
    }
    
    const newQuality = QUALITY_ORDER[currentIndex + 1];
    
    // Создаём новый предмет
    const names = {
        common: 'Обычный',
        uncommon: 'Необычный',
        rare: 'Редкий',
        mythical: 'Мифический',
        legendary: 'Легендарный',
        ancient: 'Древний'
    };
    
    const icons = ['🔫', '🎯', '🗡️', '🧤', '💎', '⚡'];
    const newItem = {
        id: Date.now() + Math.random(),
        name: `${icons[Math.floor(Math.random() * icons.length)]} ${names[newQuality]} предмет`,
        quality: newQuality,
        icon: icons[Math.floor(Math.random() * icons.length)]
    };
    
    // Очищаем слоты
    state.upgradeSlots = [];
    state.inventory.push(newItem);
    
    document.getElementById('upgradeResult').innerHTML = `
        ✅ Апгрейд успешен! Получен: 
        <span style="color:${getQualityColor(newQuality)};font-weight:700;">
            ${newItem.name} (${newQuality})
        </span>
    `;
    
    renderUpgradeSlots();
    renderInventory();
    updateUI();
    saveState();
}

// ========== ОЧИСТКА ИНВЕНТАРЯ ==========
function clearInventory() {
    if (state.inventory.length === 0) {
        alert('Инвентарь уже пуст!');
        return;
    }
    if (confirm('🗑 Очистить весь инвентарь?')) {
        state.inventory = [];
        state.upgradeSlots = [];
        renderInventory();
        renderUpgradeSlots();
        updateUI();
        saveState();
        document.getElementById('upgradeResult').innerHTML = '';
    }
}

// ========== ПРОФИЛЬ ==========
function openProfile() {
    updateUI();
    document.getElementById('profileModal').classList.add('open');
}

function closeProfile() {
    document.getElementById('profileModal').classList.remove('open');
}

function addMoney() {
    state.balance += 100;
    updateUI();
}

// ========== НАВИГАЦИЯ ==========
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        const tabId = this.dataset.tab;
        document.getElementById(`tab-${tabId}`).classList.add('active');
    });
});

// ========== ЗАКРЫТИЕ МОДАЛОК ПО КЛИКУ ВНЕ ==========
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('open');
        }
    });
});

// ========== ЗАПУСК ==========
loadState();
updateUI();