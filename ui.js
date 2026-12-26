// ========== ENTRY POINT ==========
document.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  // Renderer will be created after map exists
  let renderer = null;
  let ui = null;

  // Temporary empty renderer for lobby phase
  const canvas = document.getElementById('map-canvas');
  
  // Multiplayer needs ui reference – we create a thin wrapper first
  const mp = new Multiplayer(game, {
    showRoomInfo: (...args) => ui && ui.showRoomInfo(...args),
    toast: (...args) => ui && ui.toast(...args),
    showGame: () => {
      // Create real renderer now that provinces exist
      renderer = new MapRenderer(canvas, game.provinces);
      ui.renderer = renderer;
      ui.showGame();
      
      // Auto-select capital
      const pl = game.players[game.localPlayerId];
      if (pl && pl.capitalId !== null) {
        game.selectedProvince = pl.capitalId;
        renderer.selectedId = pl.capitalId;
        ui.updateProvincePanel(game.provinces[pl.capitalId]);
        // Center on capital
        const cap = game.provinces[pl.capitalId];
        renderer.offsetX = canvas.width / 2 - cap.x * renderer.scale;
        renderer.offsetY = canvas.height / 2 - cap.y * renderer.scale;
        renderer.render();
      }
    }
  });

  window.mp = mp;
  window.game = game;

  // Create UI (renderer set later)
  ui = new UI(game, null);
  ui.init();

  // Small quality-of-life: prefill join name
  const nameInput = document.getElementById('player-name');
  if (nameInput && !nameInput.value) nameInput.value = 'Imperator';
});
