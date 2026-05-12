// 浪人社区 - 主逻辑

const App = {
  currentPage: 'rank',

  init() {
    this.bindTabs();
    this.renderRank();
    this.renderParks();
    this.renderPhotos();
    this.renderVideos();
    this.renderTricks();
    this.renderMarket();
  },

  // Tab 切换
  bindTabs() {
    document.querySelectorAll('.tab-item').forEach(tab => {
      tab.addEventListener('click', () => {
        const page = tab.dataset.page;
        this.switchPage(page);
      });
    });
  },

  switchPage(page) {
    this.currentPage = page;
    document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    document.getElementById(`page-${page}`).classList.add('active');
    window.scrollTo(0, 0);
  },

  // ========== 排名页 ==========
  renderRank() {
    const list = document.getElementById('rank-list');
    list.innerHTML = MOCK.players.map((p, i) => {
      const rank = i + 1;
      const badgeClass = rank === 1 ? 'top1' : rank === 2 ? 'top2' : rank === 3 ? 'top3' : 'normal';
      return `
        <div class="rank-card">
          <div class="rank-badge ${badgeClass}">${rank}</div>
          <img class="rank-avatar" src="${p.avatar}" alt="${p.name}">
          <div class="rank-info">
            <div class="rank-name">${p.name} <span style="font-size:11px;color:#6B7280;font-weight:400">${p.city}</span></div>
            <div class="rank-tricks">掌握 ${p.tricks} 种招式 · 最强：${p.topTrick}</div>
          </div>
          <div class="rank-score">${p.score}<small>分</small></div>
        </div>
      `;
    }).join('');
  },

  // ========== 冲浪公园页 ==========
  renderParks() {
    const grid = document.getElementById('park-grid');
    grid.innerHTML = MOCK.parks.map(p => `
      <div class="park-card" onclick="App.showParkDetail('${p.name}', '${p.address}')">
        <img class="park-card-img" src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="park-card-info">
          <div class="park-card-name">${p.name}</div>
          <div class="park-card-addr"><i class="fas fa-map-marker-alt" style="color:#EF4444;font-size:10px"></i> ${p.address}</div>
        </div>
      </div>
    `).join('');

    // 搜索功能
    document.getElementById('park-search').addEventListener('input', (e) => {
      const keyword = e.target.value.toLowerCase();
      const filtered = MOCK.parks.filter(p =>
        p.name.toLowerCase().includes(keyword) ||
        p.city.toLowerCase().includes(keyword) ||
        p.address.toLowerCase().includes(keyword)
      );
      grid.innerHTML = filtered.map(p => `
        <div class="park-card" onclick="App.showParkDetail('${p.name}', '${p.address}')">
          <img class="park-card-img" src="${p.img}" alt="${p.name}" loading="lazy">
          <div class="park-card-info">
            <div class="park-card-name">${p.name}</div>
            <div class="park-card-addr"><i class="fas fa-map-marker-alt" style="color:#EF4444;font-size:10px"></i> ${p.address}</div>
          </div>
        </div>
      `).join('');
    });
  },

  showParkDetail(name, addr) {
    this.toast(`${name}\n${addr}`);
  },

  // ========== 照片墙页 ==========
  renderPhotos() {
    const wall = document.getElementById('photo-wall');
    wall.innerHTML = MOCK.photos.map(p => `
      <div class="photo-card">
        <img class="photo-card-img" src="${p.img}" alt="" loading="lazy">
        <div class="photo-card-bottom">
          <div class="photo-user">
            <img class="photo-user-avatar" src="${p.avatar}" alt="">
            <span class="photo-user-name">${p.user}</span>
          </div>
          <button class="photo-like" data-id="${p.id}" onclick="App.toggleLike(${p.id})">
            <i class="far fa-heart"></i>
            <span class="like-count">${p.likes}</span>
          </button>
        </div>
      </div>
    `).join('');
  },

  toggleLike(id) {
    const btn = document.querySelector(`.photo-like[data-id="${id}"]`);
    const icon = btn.querySelector('i');
    const countEl = btn.querySelector('.like-count');
    const isLiked = btn.classList.contains('liked');
    const photo = MOCK.photos.find(p => p.id === id);

    if (isLiked) {
      btn.classList.remove('liked');
      icon.className = 'far fa-heart';
      photo.likes--;
    } else {
      btn.classList.add('liked');
      icon.className = 'fas fa-heart';
      photo.likes++;
    }
    countEl.textContent = photo.likes;
  },

  // ========== 教学视频页 ==========
  renderVideos() {
    const list = document.getElementById('video-list');
    list.innerHTML = MOCK.videos.map(v => `
      <div class="video-card">
        <div class="video-card-cover">
          ${v.url ? `<iframe src="${v.url}" allowfullscreen></iframe>` :
            `<div class="video-placeholder"><i class="fas fa-play-circle"></i></div>`}
        </div>
        <div class="video-card-info">
          <div class="video-card-title">${v.title}</div>
          <div class="video-card-desc">${v.desc}</div>
          <div class="video-card-meta">
            <span><i class="fas fa-play"></i> ${(v.views / 1000).toFixed(1)}k 次播放</span>
            <span><i class="fas fa-clock"></i> ${v.duration}</span>
            <span><i class="fas fa-signal"></i> ${v.level}</span>
          </div>
        </div>
      </div>
    `).join('');
  },

  // ========== 招式挑战页 ==========
  renderTricks() {
    const list = document.getElementById('trick-list');
    list.innerHTML = MOCK.tricks.map(t => `
      <div class="trick-card">
        <div class="trick-icon"><i class="fas ${t.icon}"></i></div>
        <div class="trick-info">
          <div class="trick-name">${t.name} <span style="font-size:11px;color:#6B7280;font-weight:400">${t.nameEn}</span></div>
          <div class="trick-score-line">
            <span class="trick-score">${t.score} 分</span>
            <span class="trick-count">${t.count} 人已挑战</span>
          </div>
        </div>
        <button class="trick-btn" onclick="App.openUploadModal('${t.name}', ${t.id})">提交视频</button>
      </div>
    `).join('');
  },

  openUploadModal(trickName, trickId) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>提交挑战：${trickName}</h3>
          <button class="modal-close" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></button>
        </div>
        <div class="upload-area" onclick="document.getElementById('video-file').click()">
          <i class="fas fa-cloud-upload-alt"></i>
          <div>点击上传视频</div>
          <div style="font-size:11px;margin-top:4px">支持 MP4、MOV 格式，最大 100MB</div>
          <input type="file" id="video-file" accept="video/*" style="display:none">
        </div>
        <p style="font-size:12px;color:#6B7280;margin-bottom:16px;line-height:1.6">
          提交后将由AI系统自动识别判断动作完成情况，识别通过后将获得对应积分。请确保视频清晰、完整展示动作过程。
        </p>
        <button class="btn-primary" onclick="App.submitTrick(${trickId})">提交审核</button>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });
  },

  submitTrick(trickId) {
    document.querySelector('.modal-overlay')?.remove();
    const trick = MOCK.tricks.find(t => t.id === trickId);
    trick.count++;
    this.renderTricks();
    this.toast('视频已提交，等待AI审核');
  },

  // ========== 二手交易页 ==========
  renderMarket() {
    const grid = document.getElementById('market-grid');
    grid.innerHTML = MOCK.market.map(item => `
      <div class="market-card" onclick="App.openMarketDetail(${item.id})">
        <img class="market-card-img" src="${item.img}" alt="${item.title}" loading="lazy">
        <div class="market-card-info">
          <div class="market-card-title">${item.title}</div>
          <div class="market-card-price">¥${item.price} <small style="color:#6B7280;text-decoration:line-through">¥${item.originalPrice}</small></div>
          <div class="market-card-meta">
            <div class="market-card-user">
              <img src="${item.avatar}" alt="">
              <span>${item.user}</span>
            </div>
            <span>${item.city} · ${item.condition}</span>
          </div>
        </div>
      </div>
    `).join('');
  },

  openMarketDetail(itemId) {
    const item = MOCK.market.find(m => m.id === itemId);
    if (!item) return;

    const discount = Math.round((1 - item.price / item.originalPrice) * 100);
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>商品详情</h3>
          <button class="modal-close" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></button>
        </div>
        <img src="${item.img}" alt="" style="width:100%;border-radius:12px;margin-bottom:16px">
        <h4 style="font-size:16px;margin-bottom:8px">${item.title}</h4>
        <div style="display:flex;align-items:baseline;gap:8px;margin-bottom:12px">
          <span style="font-size:24px;font-weight:700;color:#EF4444">¥${item.price}</span>
          <span style="font-size:13px;color:#6B7280;text-decoration:line-through">¥${item.originalPrice}</span>
          <span style="font-size:12px;background:#FEE2E2;color:#EF4444;padding:2px 6px;border-radius:4px">省${discount}%</span>
        </div>
        <div style="display:flex;gap:12px;font-size:13px;color:#6B7280;margin-bottom:16px">
          <span><i class="fas fa-map-marker-alt"></i> ${item.city}</span>
          <span><i class="fas fa-star"></i> ${item.condition}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;padding:12px;background:#F9FAFB;border-radius:8px;margin-bottom:16px">
          <img src="${item.avatar}" alt="" style="width:32px;height:32px;border-radius:50%">
          <div>
            <div style="font-weight:600;font-size:14px">${item.user}</div>
            <div style="font-size:11px;color:#6B7280">个人卖家</div>
          </div>
        </div>
        <div style="background:#FEF3C7;border-radius:8px;padding:10px;font-size:11px;color:#92400E;line-height:1.6;margin-bottom:16px">
          <i class="fas fa-shield-alt" style="margin-right:4px"></i>
          本平台仅提供信息发布服务，交易由买卖双方自行完成。请通过平台内沟通确认商品信息后再进行交易，谨防诈骗。严禁发布假冒伪劣商品，违者将封禁账号。
        </div>
        <button class="btn-primary" onclick="App.toast('已复制卖家联系方式');document.querySelector('.modal-overlay').remove()">
          <i class="fas fa-comment-dots"></i> 联系卖家
        </button>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });
  },

  // ========== 工具方法 ==========
  toast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
