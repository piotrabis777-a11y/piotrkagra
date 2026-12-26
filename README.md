// ========== MULTIPLAYER (localStorage + room codes) ==========
// Pure client-side room system. Works great for:
// - Hotseat / same device
// - Multiple tabs on same machine
// - Foundation ready to plug real WebSocket / Firebase later
// Room codes are 6-char alphanumeric.

class Multiplayer {
  constructor(game, ui) {
    this.game = game;
    this.ui = ui;
    this.roomCode = null;
    this.isHost = false;
    this.localId = null;
    this.pollTimer = null;
  }

  _generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  _storageKey(code) {
    return 'strategia_room_' + code;
  }

  _saveRoom(data) {
    try {
      localStorage.setItem(this._storageKey(this.roomCode), JSON.stringify(data));
    } catch (e) {
      console.warn('localStorage full or blocked', e);
    }
  }

  _loadRoom() {
    try {
      const raw = localStorage.getItem(this._storageKey(this.roomCode));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  createRoom(playerName, civId, provinceCount = 320) {
    this.roomCode = this._generateCode();
    this.isHost = true;
    this.localId = 'p1';

    this.game.init(provinceCount);
    this.game.roomCode = this.roomCode;
    this.game.isHost = true;
    this.game.localPlayerId = this.localId;
    this.game.addPlayer(this.localId, playerName, civId);

    const roomData = {
      code: this.roomCode,
      hostId: this.localId,
      provinceCount,
      players: [{ id: this.localId, name: playerName, civId }],
      started: false,
      created: Date.now()
    };
    this._saveRoom(roomData);

    this.ui.showRoomInfo(this.roomCode, roomData.players);
    this.ui.toast(`Pokój utworzony: ${this.roomCode}`, 'success');

    // Poll for new joiners
    this.pollTimer = setInterval(() => this._pollLobby(), 1500);
  }

  joinRoom(code, playerName) {
    this.roomCode = code.toUpperCase();
    const room = this._loadRoom();
    if (!room) {
      this.ui.toast('Nie znaleziono pokoju o tym kodzie (na tym urządzeniu)', 'danger');
      return;
    }
    if (room.started) {
      this.ui.toast('Gra już wystartowała', 'warning');
      return;
    }
    if (room.players.length >= 8) {
      this.ui.toast('Pokój pełny', 'warning');
      return;
    }

    this.isHost = false;
    this.localId = 'p' + (room.players.length + 1);

    // Pick a free civ
    const usedCivs = new Set(room.players.map(p => p.civId));
    let civId = CIVILIZATIONS.find(c => !usedCivs.has(c.id))?.id || CIVILIZATIONS[0].id;

    room.players.push({ id: this.localId, name: playerName, civId });
    this._saveRoom(room);

    this.game.localPlayerId = this.localId;
    this.ui.showRoomInfo(this.roomCode, room.players);
    this.ui.toast(`Dołączono do ${this.roomCode}`, 'success');

    this.pollTimer = setInterval(() => this._pollLobby(), 1500);
  }

  _pollLobby() {
    const room = this._loadRoom();
    if (!room) return;
    this.ui.showRoomInfo(this.roomCode, room.players);

    if (room.started && !this.game.started) {
      this._startFromRoom(room);
    }
  }

  startGame() {
    if (!this.isHost) {
      this.ui.toast('Tylko host może wystartować', 'warning');
      return;
    }
    const room = this._loadRoom();
    if (!room || room.players.length < 1) return;

    room.started = true;
    this._saveRoom(room);
    this._startFromRoom(room);
  }

  _startFromRoom(room) {
    clearInterval(this.pollTimer);

    // Rebuild game state
    this.game.init(room.provinceCount || 320);
    this.game.roomCode = this.roomCode;
    this.game.started = true;
    this.game.localPlayerId = this.localId;

    for (const p of room.players) {
      this.game.addPlayer(p.id, p.name, p.civId);
      this.game.assignStartingLand(p.id);
    }

    this.game.addLog(`Gra rozpoczęta! Kod pokoju: ${this.roomCode}`);
    this.ui.showGame();
    this.ui.toast('Gra wystartowała!', 'success');
  }
}
