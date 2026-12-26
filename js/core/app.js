const LV = window.LV || {};
LV.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    LV.router.init();
  },
  applyTheme() {
    let t = LV.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = LV.storage.getSettings(); s.theme = theme; LV.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    LV.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for LinkVault' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    LV.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    LV.utils.toast('Sample data loaded', 'success');
    LV.router.navigate('dashboard');
  }
};
window.LV = LV;
