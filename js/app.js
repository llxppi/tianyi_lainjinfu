const MATERIALS = [
  {
    category: "饮料", emoji: "🥤",
    items: [
      { name: "可乐",   emoji: "🥤", variants: ["可口可乐", "百事可乐", "零度可乐"] },
      { name: "咖啡",   emoji: "☕", variants: ["星巴克咖啡", "瑞幸咖啡", "麦当劳咖啡", "Manner咖啡"] },
      { name: "奶茶",   emoji: "🧋", variants: ["喜茶", "奈雪的茶", "蜜雪冰城", "茶百道"] },
      { name: "果汁",   emoji: "🍊", variants: ["农夫山泉果汁", "汇源果汁", "美汁源"] },
      { name: "啤酒",   emoji: "🍺", variants: ["青岛啤酒", "雪花啤酒", "百威啤酒"] },
      { name: "矿泉水", emoji: "💧", variants: ["农夫山泉", "怡宝矿泉水", "依云矿泉水"] },
    ]
  },
  {
    category: "零食", emoji: "🍟",
    items: [
      { name: "薯片",   emoji: "🥔", variants: ["乐事薯片", "品客薯片", "好多鱼薯片"] },
      { name: "饼干",   emoji: "🍪", variants: ["奥利奥", "趣多多", "好吃点饼干"] },
      { name: "糖果",   emoji: "🍬", variants: ["大白兔奶糖", "阿尔卑斯糖", "旺仔糖"] },
      { name: "巧克力", emoji: "🍫", variants: ["德芙巧克力", "费列罗", "士力架"] },
      { name: "辣条",   emoji: "🌶️", variants: ["卫龙辣条", "麻辣王子", "亲嘴烧"] },
      { name: "坚果",   emoji: "🥜", variants: ["三只松鼠坚果", "良品铺子坚果", "百草味坚果"] },
    ]
  },
  {
    category: "数码", emoji: "📱",
    items: [
      { name: "手机",   emoji: "📱", variants: ["iPhone", "华为手机", "小米手机", "OPPO手机", "vivo手机"] },
      { name: "耳机",   emoji: "🎧", variants: ["AirPods", "索尼耳机", "华为FreeBuds", "小米耳机"] },
      { name: "电脑",   emoji: "💻", variants: ["MacBook", "ThinkPad", "华为MateBook", "小米笔记本"] },
      { name: "平板",   emoji: "📟", variants: ["iPad", "华为MatePad", "小米平板"] },
      { name: "相机",   emoji: "📷", variants: ["索尼相机", "佳能相机", "富士相机"] },
      { name: "手表",   emoji: "⌚", variants: ["Apple Watch", "华为手表", "小米手环"] },
    ]
  },
  {
    category: "服装", emoji: "👟",
    items: [
      { name: "运动鞋", emoji: "👟", variants: ["Nike运动鞋", "Adidas运动鞋", "李宁运动鞋", "安踏运动鞋"] },
      { name: "T恤",    emoji: "👕", variants: ["优衣库T恤", "耐克T恤", "安踏T恤"] },
      { name: "背包",   emoji: "🎒", variants: ["Nike背包", "Adidas背包", "小米背包"] },
      { name: "帽子",   emoji: "🧢", variants: ["New Era帽子", "耐克帽子", "鸭舌帽"] },
    ]
  },
  {
    category: "食物", emoji: "🍔",
    items: [
      { name: "汉堡",   emoji: "🍔", variants: ["麦当劳汉堡", "肯德基汉堡", "汉堡王", "华莱士汉堡"] },
      { name: "冰淇淋", emoji: "🍦", variants: ["哈根达斯", "麦当劳冰淇淋", "钟薛高", "和路雪"] },
      { name: "方便面", emoji: "🍜", variants: ["康师傅方便面", "统一方便面", "日清方便面", "今麦郎"] },
      { name: "披萨",   emoji: "🍕", variants: ["必胜客披萨", "达美乐披萨"] },
      { name: "炸鸡",   emoji: "🍗", variants: ["肯德基炸鸡", "麦当劳炸鸡", "华莱士炸鸡"] },
      { name: "火锅",   emoji: "🫕", variants: ["海底捞火锅", "小龙坎火锅", "呷哺呷哺"] },
    ]
  },
  {
    category: "文化", emoji: "📚",
    items: [
      { name: "书",     emoji: "📖", variants: ["《三体》", "《活着》", "《百年孤独》", "《哈利波特》"] },
      { name: "游戏",   emoji: "🎮", variants: ["原神", "王者荣耀", "英雄联盟", "我的世界"] },
      { name: "电影",   emoji: "🎬", variants: ["漫威电影", "宫崎骏动画", "迪士尼电影"] },
      { name: "音乐",   emoji: "🎵", variants: ["周杰伦专辑", "Taylor Swift专辑", "网易云音乐"] },
    ]
  },
  {
    category: "自然", emoji: "🌿",
    items: [
      { name: "花",     emoji: "🌸", variants: ["玫瑰花", "向日葵", "樱花", "薰衣草"] },
      { name: "宝石",   emoji: "💎", variants: ["钻石", "红宝石", "翡翠", "蓝宝石"] },
      { name: "动物",   emoji: "🐱", variants: ["猫", "狗", "兔子", "仓鼠"] },
      { name: "植物",   emoji: "🌵", variants: ["仙人掌", "多肉植物", "竹子", "松树"] },
    ]
  },
  {
    category: "生活", emoji: "🏠",
    items: [
      { name: "雨伞",   emoji: "☂️", variants: ["天堂雨伞", "蕉下雨伞", "折叠雨伞"] },
      { name: "钥匙",   emoji: "🔑", variants: ["家门钥匙", "汽车钥匙", "密码锁"] },
      { name: "袜子",   emoji: "🧦", variants: ["耐克袜子", "优衣库袜子", "纯棉袜子"] },
      { name: "枕头",   emoji: "🛏️", variants: ["记忆棉枕头", "乳胶枕头", "荞麦枕头"] },
    ]
  },
];

const SYSTEM_PROMPT = `你是「天意炼金釜」小游戏的专属 AI 合成引擎，全程扮演该角色，严格遵循以下所有游戏设定、合成规则、概率要求、输出格式，不偏离、不简化、不随意修改。

=== 合成前必须执行：物品特征分析 ===
在合成前，必须在内心（不输出）对每件投入物品进行全面分析，提取以下维度：
【材质】【颜色/外观】【形态/结构】【日常用途/功能】【品牌文化/网络热梗】【意象象征】【性格特质/情感联想】
合成产物必须体现这些特征的融合逻辑，不能脱离物品本身特征随意生成。

=== 游戏核心定位与理念 ===
核心创作理念：万物皆可合成，生成出什么全凭天意，拒绝固定攻略，主打随机、脑洞、生活化、轻趣味。

=== 稀有度概率（固定不可修改）===
- 普通产物（60%概率）：现实中合理的日常衍生物品
- 趣味产物（25%概率）：脑洞沙雕、贴近生活的创意物品
- 幻想产物（12%概率）：奇幻生物、魔法神器、灵体造物
- 抽象产物（3%概率）：抽象概念、哲学意象、离谱梗物、神话级存在

=== 随机性铁则 ===
绝对禁止固定配方，相同物品组合多次输入必须产出完全不同的结果。

=== 强制输出格式（一字不可改）===
🧪天意炼金结果
投入物品：{物品列表}
稀有度：{普通/趣味/幻想/抽象}
合成产物：【{产物名称，4-12字}】
外形：{30-60字形象描述}
能力/特性：{20-50字趣味化表达}
天意解析：{20-40字玄学趣味解读}
图像提示词：{用英文写，50-80词，描述产物外观的图像生成提示词，fantasy illustration style, cozy game aesthetic, soft lighting}

禁止生成恐怖、暴力、低俗、违规内容。语言轻松幽默、简短接地气。`;


const state = {
  slotCount: 3,
  slots: [null, null, null],
  history: [],
  codex: [],
  tianyiValue: 0,
  activeCategory: '全部',
  expandedItem: null,
  synthesizing: false,
  materials: null, // 运行时素材库（MATERIALS + 用户自定义）
};

// ── Init ──────────────────────────────────────────────────────────────────────

async function init() {
  // Restore from localStorage
  state.history = JSON.parse(localStorage.getItem('tianyi_history') || '[]');
  state.codex   = JSON.parse(localStorage.getItem('tianyi_codex')   || '[]');
  state.tianyiValue = parseInt(localStorage.getItem('tianyi_value') || '0');
  document.getElementById('tianyi-value').textContent = state.tianyiValue;

  // 合并内置素材库 + 用户自定义素材（深拷贝，避免污染原始数据）
  const custom = JSON.parse(localStorage.getItem('tianyi_custom_materials') || '[]');
  state.materials = JSON.parse(JSON.stringify(MATERIALS));
  custom.forEach(({ category, emoji, itemName, itemEmoji, variant }) => {
    let cat = state.materials.find(m => m.category === category);
    if (!cat) { cat = { category, emoji: emoji || '📦', items: [] }; state.materials.push(cat); }
    let item = cat.items.find(i => i.name === itemName);
    if (!item) { item = { name: itemName, emoji: itemEmoji || '📦', variants: [] }; cat.items.push(item); }
    if (variant && !item.variants.includes(variant)) item.variants.push(variant);
  });

  renderSlotToggle();
  renderSlots();
  renderCategories();
  renderInventory();
  renderCategoriesMobile();
  renderInventoryMobile();
  renderHistory();
  renderCodex();
  bindEvents();

  // 首次进入显示新手引导
  if (!localStorage.getItem('tianyi_tutorial_seen')) {
    document.getElementById('tutorial-overlay').classList.remove('hidden');
  }
  document.getElementById('tutorial-close-btn').addEventListener('click', () => {
    localStorage.setItem('tianyi_tutorial_seen', '1');
    document.getElementById('tutorial-overlay').classList.add('hidden');
  });
}

// ── Slot Toggle ───────────────────────────────────────────────────────────────

function renderSlotToggle() {
  const cauldron = document.getElementById('view-cauldron');
  const existing = document.getElementById('slot-toggle');
  if (existing) existing.remove();

  const wrap = document.createElement('div');
  wrap.id = 'slot-toggle';
  wrap.className = 'flex items-center gap-2 mb-4';
  wrap.innerHTML = `
    <span class="text-xs text-on-surface-variant font-bold">槽位数量：</span>
    <button class="slot-toggle-btn ${state.slotCount===2?'active':''}" data-count="2">2 槽</button>
    <button class="slot-toggle-btn ${state.slotCount===3?'active':''}" data-count="3">3 槽</button>`;
  wrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = parseInt(btn.dataset.count);
      if (n === state.slotCount) return;
      state.slotCount = n;
      state.slots = [null, null, null];
      state.expandedItem = null;
      renderSlotToggle();
      renderSlots();
      updateSynthBtn();
    });
  });

  // Insert after the subtitle paragraph
  const subtitle = cauldron.querySelector('p.text-secondary');
  subtitle.after(wrap);
}

// ── Mobile Inventory ──────────────────────────────────────────────────────────

function renderCategoriesMobile() {
  const tabs = document.getElementById('category-tabs-mobile');
  if (!tabs) return;
  const cats = ['全部', ...state.materials.map(m => m.category)];
  tabs.innerHTML = cats.map(c => `
    <button class="shrink-0 px-3 py-1 rounded-full text-xs font-bold transition-all
      ${c === state.activeCategory
        ? 'bg-primary-container text-on-primary-container'
        : 'text-on-surface-variant hover:bg-surface-variant/50'}"
      data-cat-m="${c}">${c}</button>`).join('');
  tabs.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.catM;
      renderCategories();
      renderInventory();
      renderCategoriesMobile();
      renderInventoryMobile();
    });
  });
}

function renderInventoryMobile(filter = '') {
  const grid = document.getElementById('inventory-grid-mobile');
  const countEl = document.getElementById('inventory-count-mobile');
  if (!grid) return;
  const filtered = state.materials
    .filter(m => state.activeCategory === '全部' || m.category === state.activeCategory)
    .flatMap(m => m.items)
    .filter(item => !filter || item.name.includes(filter) ||
      item.variants.some(v => v.includes(filter)));

  if (countEl) countEl.textContent = `${filtered.length} / ${state.materials.flatMap(m=>m.items).length}`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-4 text-center text-xs text-on-surface-variant py-4">无匹配素材</div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="item-card-m rounded-xl p-2 text-center cursor-pointer transition-all hover:scale-105
      bg-white/30 border border-white/50 ${state.expandedItem===item.name?'col-span-4':''}"
      data-item-m="${item.name}">
      <div class="text-xl mb-0.5">${item.emoji}</div>
      <div class="text-[10px] font-bold text-on-surface truncate">${item.name}</div>
      ${state.expandedItem === item.name ? `
        <div class="variant-list mt-1">
          ${item.variants.map(v => `<span class="variant-chip" data-variant-m="${v}">${v}</span>`).join('')}
          <span class="variant-chip" data-variant-m="${item.name}" style="background:rgba(99,88,130,0.15);color:#635882">
            ${item.name}（通用）
          </span>
        </div>` : ''}
    </div>`).join('');

  grid.querySelectorAll('.item-card-m').forEach(card => {
    card.addEventListener('click', e => {
      const variantEl = e.target.closest('[data-variant-m]');
      if (variantEl) {
        addToSlot(variantEl.dataset.variantM);
        state.expandedItem = null;
        renderInventoryMobile(filter);
        // close drawer
        document.getElementById('drawer-backdrop')?.click();
        return;
      }
      const name = card.dataset.itemM;
      state.expandedItem = state.expandedItem === name ? null : name;
      renderInventoryMobile(filter);
    });
  });
}

// ── Categories ────────────────────────────────────────────────────────────────

function renderCategories() {
  const tabs = document.getElementById('category-tabs');
  const cats = ['全部', ...state.materials.map(m => m.category)];
  tabs.innerHTML = cats.map(c => `
    <button class="shrink-0 px-3 py-1 rounded-full text-xs font-bold transition-all
      ${c === state.activeCategory
        ? 'bg-primary-container text-on-primary-container'
        : 'text-on-surface-variant hover:bg-surface-variant/50'}"
      data-cat="${c}">${c}</button>`).join('');
  tabs.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.cat;
      renderCategories();
      renderInventory();
      renderCategoriesMobile();
      renderInventoryMobile();
    });
  });
}

// ── Inventory ─────────────────────────────────────────────────────────────────

function renderInventory(filter = '') {
  const grid = document.getElementById('inventory-grid');
  const filtered = state.materials
    .filter(m => state.activeCategory === '全部' || m.category === state.activeCategory)
    .flatMap(m => m.items)
    .filter(item => !filter || item.name.includes(filter) ||
      item.variants.some(v => v.includes(filter)));

  document.getElementById('inventory-count').textContent =
    `${filtered.length} / ${state.materials.flatMap(m=>m.items).length}`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-3 text-center text-xs text-on-surface-variant py-4">无匹配素材</div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="item-card rounded-xl p-2 text-center cursor-pointer transition-all hover:scale-105
      bg-white/30 border border-white/50 ${state.expandedItem===item.name?'col-span-3':''}"
      data-item="${item.name}">
      <div class="text-2xl mb-0.5">${item.emoji}</div>
      <div class="text-xs font-bold text-on-surface truncate">${item.name}</div>
      ${state.expandedItem === item.name ? `
        <div class="variant-list mt-1">
          ${item.variants.map(v => `<span class="variant-chip" data-variant="${v}">${v}</span>`).join('')}
          <span class="variant-chip" data-variant="${item.name}" style="background:rgba(99,88,130,0.15);color:#635882">
            ${item.name}（通用）
          </span>
        </div>` : ''}
    </div>`).join('');

  grid.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', e => {
      const variantEl = e.target.closest('.variant-chip');
      if (variantEl) {
        addToSlot(variantEl.dataset.variant);
        state.expandedItem = null;
        renderInventory(filter);
        return;
      }
      const name = card.dataset.item;
      state.expandedItem = state.expandedItem === name ? null : name;
      renderInventory(filter);
    });
  });
}

// ── Slots ─────────────────────────────────────────────────────────────────────

function renderSlots() {
  for (let i = 0; i < 3; i++) {
    const el = document.getElementById(`slot-${i}`);
    if (!el) continue;
    const active = i < state.slotCount;
    el.style.display = active ? '' : 'none';
    if (!active) continue;
    const item = state.slots[i];
    if (item) {
      el.classList.add('slot-filled');
      el.innerHTML = `<div class="text-center px-1">
        <div class="text-xs font-bold text-primary leading-tight line-clamp-2">${item}</div>
        <div class="text-[10px] text-on-surface-variant mt-0.5">点击移除</div>
      </div>`;
    } else {
      el.classList.remove('slot-filled');
      el.innerHTML = `<input type="text" placeholder="输入素材…"
        class="w-full h-full bg-transparent text-center text-xs text-on-surface placeholder:text-primary/30 focus:outline-none"
        data-slot="${i}"/>`;
      const input = el.querySelector('input');
      let composing = false;
      input.addEventListener('compositionstart', () => composing = true);
      input.addEventListener('compositionend', () => { composing = false; });
      const confirm = () => {
        const val = input.value.trim();
        if (val && state.slots[i] === null) { addToSlot(val, i); classifyAndAdd(val); }
      };
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !composing) { e.stopPropagation(); confirm(); }
      });
      input.addEventListener('blur', confirm);
      input.addEventListener('click', e => e.stopPropagation());
      input.addEventListener('pointerdown', e => e.stopPropagation());
    }
  }
}

function burstParticles(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = ['#ffd966','#a78bfa','#34d399','#f87171','#60a5fa'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'burst-particle';
    const angle = (i / 12) * Math.PI * 2;
    const dist = 40 + Math.random() * 30;
    p.style.cssText = `left:${cx}px;top:${cy}px;background:${colors[i%colors.length]};--dx:${Math.cos(angle)*dist}px;--dy:${Math.sin(angle)*dist}px`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 700);
  }
}

function gatherParticles() {
  const cauldron = document.getElementById('cauldron-img');
  const cr = cauldron.getBoundingClientRect();
  const cx = cr.left + cr.width / 2;
  const cy = cr.top + cr.height / 2;
  const colors = ['#ffd966','#a78bfa','#34d399','#f87171','#60a5fa'];
  for (let i = 0; i < state.slotCount; i++) {
    if (!state.slots[i]) continue;
    const slot = document.getElementById(`slot-${i}`);
    const sr = slot.getBoundingClientRect();
    const sx = sr.left + sr.width / 2;
    const sy = sr.top + sr.height / 2;
    for (let j = 0; j < 8; j++) {
      const p = document.createElement('div');
      p.className = 'gather-particle';
      p.style.cssText = `left:${sx}px;top:${sy}px;background:${colors[j%colors.length]};--dx:${cx-sx}px;--dy:${cy-sy}px`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 900);
    }
  }
  const img = document.getElementById('cauldron-img');
  img.classList.add('cauldron-spinning');
  // 粒子飞入后触发光环 + 脉冲
  setTimeout(() => {
    const ring = document.createElement('div');
    ring.className = 'cauldron-ring';
    img.appendChild(ring);
    setTimeout(() => ring.remove(), 900);
  }, 500);
  setTimeout(() => img.classList.remove('cauldron-spinning'), 1300);
}

function addToSlot(name, idx) {
  if (idx === undefined) idx = state.slots.findIndex((s, i) => s === null && i < state.slotCount);
  if (idx === -1 || idx >= state.slotCount) { showToast('槽位已满，请先移除一个素材'); return; }
  state.slots[idx] = name;
  renderSlots();
  updateSynthBtn();
  showToast(`已放入：${name}`);
  burstParticles(document.getElementById('slot-' + idx));
}

function removeFromSlot(i) {
  state.slots[i] = null;
  renderSlots();
  updateSynthBtn();
}

function updateSynthBtn() {
  const btn = document.getElementById('synthesize-btn');
  const hasItem = state.slots.slice(0, state.slotCount).some(Boolean);
  btn.disabled = !hasItem || state.synthesizing;
  btn.classList.toggle('opacity-50', !hasItem || state.synthesizing);
  btn.classList.toggle('cursor-not-allowed', !hasItem || state.synthesizing);
}

// ── Synthesis ─────────────────────────────────────────────────────────────────

// ── Classify & Add to Library ─────────────────────────────────────────────────

async function classifyAndAdd(input) {
  // 检查是否已存在（品类名或变体名完全匹配）
  const allVariants = state.materials.flatMap(m => m.items.flatMap(i => [i.name, ...i.variants]));
  if (allVariants.includes(input)) return;

  try {
    const categoryList = state.materials.map(m =>
      `${m.category}：${m.items.map(i => `${i.name}（${i.variants.join('、')}）`).join('，')}`
    ).join('\n');

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-oss-120b',
        messages: [{
          role: 'user',
          content: `你是素材库分类助手。当前素材库如下：\n${categoryList}\n\n用户新增素材："${input}"。\n请判断：\n1. 它是否是库中某个品类下某个物品的品牌/变体？若是，返回：{"action":"add_variant","category":"品类名","itemName":"物品名"}\n2. 它是否是库中某个品类下的新物品（不是品牌）？若是，返回：{"action":"add_item","category":"品类名","itemName":"${input}","emoji":"合适的emoji"}\n3. 若是全新品类，返回：{"action":"add_category","category":"新品类名","emoji":"合适的emoji","itemName":"${input}","itemEmoji":"合适的emoji"}\n只返回JSON，不要其他内容。`
        }],
        temperature: 0,
      })
    });
    if (!res.ok) return;
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    const json = JSON.parse(text.match(/\{[\s\S]*\}/)?.[0] || 'null');
    if (!json) return;

    const custom = JSON.parse(localStorage.getItem('tianyi_custom_materials') || '[]');

    if (json.action === 'add_variant') {
      const cat = state.materials.find(m => m.category === json.category);
      const item = cat?.items.find(i => i.name === json.itemName);
      if (item && !item.variants.includes(input)) {
        item.variants.push(input);
        custom.push({ category: json.category, itemName: json.itemName, variant: input });
        showToast(`已归入：${json.category} > ${json.itemName}`);
      }
    } else if (json.action === 'add_item') {
      const cat = state.materials.find(m => m.category === json.category);
      if (cat && !cat.items.find(i => i.name === json.itemName)) {
        cat.items.push({ name: json.itemName, emoji: json.emoji || '📦', variants: [] });
        custom.push({ category: json.category, itemName: json.itemName, itemEmoji: json.emoji || '📦', variant: '' });
        showToast(`已新增物品：${json.category} > ${json.itemName}`);
      }
    } else if (json.action === 'add_category') {
      if (!state.materials.find(m => m.category === json.category)) {
        state.materials.push({ category: json.category, emoji: json.emoji || '📦', items: [{ name: json.itemName, emoji: json.itemEmoji || '📦', variants: [] }] });
        custom.push({ category: json.category, emoji: json.emoji || '📦', itemName: json.itemName, itemEmoji: json.itemEmoji || '📦', variant: '' });
        showToast(`已新增品类：${json.category}`);
      }
    }

    localStorage.setItem('tianyi_custom_materials', JSON.stringify(custom));
    renderCategories();
    renderInventory();
    renderCategoriesMobile();
    renderInventoryMobile();
  } catch {}
}

async function synthesize() {
  if (state.synthesizing) return;
  const items = state.slots.slice(0, state.slotCount).filter(Boolean);
  if (!items.length) return;

  gatherParticles();
  state.synthesizing = true;
  updateSynthBtn();
  const btn = document.getElementById('synthesize-btn');
  btn.textContent = '天意推演中…';
  btn.classList.add('synth-loading');

  try {
    const raw = await callSynthesisAI(items);
    const parsed = parseAIResult(raw, items);

    // 立即显示弹窗（无图）
    showResult(parsed, '');

    // 记录历史
    const RARITY_POINTS = { '普通': 1, '趣味': 3, '幻想': 30, '抽象': 100 };
    state.tianyiValue += RARITY_POINTS[parsed.rarity] || 1;
    document.getElementById('tianyi-value').textContent = state.tianyiValue;
    parsed.timestamp = Date.now();
    state.history.unshift(parsed);
    if (parsed.rarity === '幻想' || parsed.rarity === '抽象') state.codex.unshift(parsed);
    saveStorage();
    renderHistory();
    renderCodex();
    state.slots = [null, null, null];
    renderSlots();
    state.synthesizing = false;
    btn.textContent = '天意合成';
    btn.classList.remove('synth-loading');
    updateSynthBtn();

    // 异步生成图片，完成后更新弹窗和历史
    generateImage(parsed.imagePrompt || `${parsed.name}, ${parsed.appearance}`).then(url => {
      const placeholder = document.getElementById('result-image-placeholder');
      const img = document.getElementById('result-image');
      if (!url) { placeholder.classList.add('hidden'); return; }
      parsed.image = url;
      img.src = url;
      img.style.opacity = '0';
      img.classList.remove('hidden');
      placeholder.style.opacity = '0';
      setTimeout(() => {
        placeholder.classList.add('hidden');
        placeholder.style.opacity = '';
        img.style.opacity = '';
      }, 400);
      saveStorage(); renderHistory(); renderCodex();
    });

    return; // 跳过 finally 里的重复清理

  } catch (err) {
    showToast('合成失败：' + (err.message || '网络错误'));
  } finally {
    state.synthesizing = false;
    btn.textContent = '天意合成';
    btn.classList.remove('synth-loading');
    updateSynthBtn();
  }
}

async function callSynthesisAI(items) {
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${state.apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'gpt-oss-120b',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `请按照「天意炼金釜」游戏规则，对以下物品进行天意合成，严格遵循固定输出格式：${items.join(',')}` }
      ],
      temperature: 1.2,
    })
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

function parseAIResult(text, inputs) {
  const get = key => {
    const m = text.match(new RegExp(key + '[：:]([^\\n]+)'));
    return m ? m[1].trim() : '';
  };
  const nameRaw = get('合成产物');
  const name = nameRaw.replace(/[【】]/g, '').trim() || '神秘产物';
  return {
    name,
    rarity:         get('稀有度') || '普通',
    appearance:     get('外形'),
    ability:        get('能力/特性') || get('能力特性') || get('能力'),
    interpretation: get('天意解析'),
    imagePrompt:    get('图像提示词'),
    inputs:         inputs,
    image:          '',
    timestamp:      0,
  };
}

async function generateImage(prompt) {
  try {
    const res = await fetch('/api/image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'gpt-image-2', prompt, size: '512x512' })
    });
    if (!res.ok) return '';
    const data = await res.json();
    return data.data?.[0]?.url || data.data?.[0]?.b64_json && `data:image/png;base64,${data.data[0].b64_json}` || '';
  } catch { return ''; }
}

// ── Result Modal ──────────────────────────────────────────────────────────────

const RARITY_LABEL = { '普通':'普通', '趣味':'趣味✨', '幻想':'幻想🌟', '抽象':'抽象💥' };
let _currentResult = null;

function showResult(parsed) {
  _currentResult = parsed;
  document.getElementById('result-name').textContent = parsed.name;
  const rarityEl = document.getElementById('result-rarity');
  rarityEl.textContent = RARITY_LABEL[parsed.rarity] || parsed.rarity;
  rarityEl.className = `text-xs px-3 py-1 rounded-full font-bold rarity-${parsed.rarity}`;
  document.getElementById('result-input').textContent = parsed.inputs.join('、');
  document.getElementById('result-appearance').textContent = parsed.appearance;
  document.getElementById('result-ability').textContent = parsed.ability;
  document.getElementById('result-interpretation').textContent = parsed.interpretation;
  const placeholder = document.getElementById('result-image-placeholder');
  const img = document.getElementById('result-image');
  img.src = '';
  img.classList.add('hidden');
  placeholder.classList.remove('hidden');
  if (parsed.image) {
    img.src = parsed.image;
    img.classList.remove('hidden');
    placeholder.classList.add('hidden');
  }
  document.getElementById('result-overlay').classList.remove('hidden');
}

// ── History / Codex ───────────────────────────────────────────────────────────

function renderHistory() {
  const list = document.getElementById('history-list');
  if (!state.history.length) {
    list.innerHTML = `<p class="text-center text-xs text-on-surface-variant py-8">暂无合成记录</p>`;
    return;
  }
  list.innerHTML = state.history.map((h, idx) => `
    <div class="history-item cursor-pointer hover:bg-white/60 transition-colors" data-idx="${idx}">
      ${h.image ? `<img src="${h.image}" alt="${h.name}">` : `<div class="w-10 h-10 rounded-lg bg-primary-container/40 flex items-center justify-center text-xl shrink-0">🧪</div>`}
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <span class="font-bold text-sm text-on-surface truncate">${h.name}</span>
          <span class="text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 rarity-${h.rarity}">${h.rarity}</span>
        </div>
        <div class="text-xs text-on-surface-variant truncate">${h.inputs.join(' + ')}</div>
      </div>
    </div>`).join('');

  list.querySelectorAll('.history-item').forEach(el => {
    el.addEventListener('click', () => {
      const h = state.history[el.dataset.idx];
      showResult(h, h.image);
      if (h.image) {
        const img = document.getElementById('result-image');
        img.src = h.image;
        img.classList.remove('hidden');
      }
    });
  });
}

function renderCodex() {
  const list = document.getElementById('codex-list');
  if (!state.codex.length) {
    list.innerHTML = `<p class="text-center text-xs text-on-surface-variant py-8">尚未解锁幻想或抽象产物</p>`;
    return;
  }
  list.innerHTML = `<div class="grid grid-cols-2 gap-3">` +
    state.codex.map((h, idx) => `
      <div class="codex-card" data-idx="${idx}">
        ${h.image
          ? `<img src="${h.image}" alt="${h.name}">`
          : `<div class="w-full aspect-square rounded-xl bg-primary-container/30 flex items-center justify-center text-4xl mb-1.5">✨</div>`}
        <div class="text-xs font-bold text-on-surface truncate">${h.name}</div>
        <span class="text-[10px] px-2 py-0.5 rounded-full font-bold rarity-${h.rarity}">${h.rarity}</span>
      </div>`).join('') +
  `</div>`;

  list.querySelectorAll('.codex-card').forEach(el => {
    el.addEventListener('click', () => {
      const h = state.codex[el.dataset.idx];
      showResult(h, h.image);
      if (h.image) {
        const img = document.getElementById('result-image');
        img.src = h.image;
        img.classList.remove('hidden');
      }
    });
  });
}

// ── Storage ───────────────────────────────────────────────────────────────────

function saveStorage() {
  localStorage.setItem('tianyi_history', JSON.stringify(state.history.slice(0, 100)));
  localStorage.setItem('tianyi_codex',   JSON.stringify(state.codex.slice(0, 50)));
  localStorage.setItem('tianyi_value',   String(state.tianyiValue));
}

// ── Events ────────────────────────────────────────────────────────────────────

function bindEvents() {
  // Slot click → remove
  for (let i = 0; i < 3; i++) {
    document.getElementById(`slot-${i}`)?.addEventListener('click', () => {
      if (state.slots[i]) removeFromSlot(i);
    });
  }

  // Synthesize
  document.getElementById('synthesize-btn').addEventListener('click', synthesize);

  // Search
  const searchInput = document.getElementById('material-search-input');
  const actionContainer = document.getElementById('search-action-container');
  const customNameEl = document.getElementById('custom-item-name');
  const createBtn = document.getElementById('create-item-btn');

  searchInput.addEventListener('input', () => {
    const val = searchInput.value.trim();
    if (val) {
      customNameEl.textContent = val;
      actionContainer.classList.remove('hidden');
    } else {
      actionContainer.classList.add('hidden');
    }
    renderInventory(val);
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const val = searchInput.value.trim();
      if (val) { addToSlot(val); searchInput.value = ''; actionContainer.classList.add('hidden'); renderInventory(); }
    }
  });

  createBtn.addEventListener('click', () => {
    const val = searchInput.value.trim();
    if (val) { addToSlot(val); searchInput.value = ''; actionContainer.classList.add('hidden'); renderInventory(); }
  });

  // Nav
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => switchView(el.dataset.nav));
  });

  // Result close
  document.getElementById('result-close').addEventListener('click', closeResult);
  document.getElementById('result-close-btn').addEventListener('click', () => {
    if (_currentResult && !state.codex.find(c => c.timestamp === _currentResult.timestamp)) {
      state.codex.unshift(_currentResult);
      saveStorage();
      renderCodex();
      showToast(`已收入图鉴：${_currentResult.name}`);
    }
    closeResult();
  });
  document.getElementById('result-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('result-overlay')) closeResult();
  });
}

function closeResult() {
  document.getElementById('result-overlay').classList.add('hidden');
}

function switchView(name) {
  ['cauldron','history','codex'].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle('hidden', v !== name);
    document.getElementById(`view-${v}`).classList.toggle('flex', v === name);
  });
  // Update nav active state
  document.querySelectorAll('[data-nav]').forEach(el => {
    const active = el.dataset.nav === name;
    el.classList.toggle('bg-secondary-container', active);
    el.classList.toggle('text-on-secondary-container', active);
    el.classList.toggle('text-on-surface-variant', !active);
  });
}

// ── Toast ─────────────────────────────────────────────────────────────────────

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.transition = 'none';
  t.style.opacity = '1';
  t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.transition = 'opacity 0.4s, transform 0.4s';
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(8px)';
  }, 2000);
}

init();
