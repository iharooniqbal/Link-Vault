document.addEventListener('DOMContentLoaded', () => {
  LV.router.register('dashboard', el => LV.modules.dashboard.render(el));
  LV.router.register('items', el => LV.modules.items.render(el));
  LV.router.register('logs', el => LV.modules.logs.render(el));
  LV.router.register('settings', el => LV.modules.settings.render(el));
  LV.app.init();
});
