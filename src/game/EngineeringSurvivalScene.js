import Phaser from 'phaser';
import { retroAudio } from '../audio/retroAudio';

export class EngineeringSurvivalScene extends Phaser.Scene {
  constructor(callbacks) {
    super('EngineeringSurvivalScene');
    this.callbacks = callbacks || {};
    this.touchInput = { left: false, right: false, jump: false };
  }

  setTouchInput(key, val) {
    this.touchInput[key] = val;
  }

  createTextures() {
    if (this.textures.exists('om_player')) return;

    const g = this.make.graphics({ x: 0, y: 0, add: false });

    // Om compact sprite (20x26) — smaller hitbox!
    g.clear();
    g.fillStyle(0x181822);
    g.fillRect(4, 0, 12, 4); // hair
    g.fillStyle(0xe8b89a);
    g.fillRect(4, 4, 12, 7); // head
    g.fillStyle(0x101015);
    g.fillRect(6, 6, 2, 2); // eye
    g.fillRect(12, 6, 2, 2); // eye
    g.fillStyle(0x8cfa94);
    g.fillRect(4, 11, 12, 8); // shirt
    g.fillStyle(0x2c3554);
    g.fillRect(5, 19, 4, 5); // leg L
    g.fillRect(11, 19, 4, 5); // leg R
    g.fillStyle(0xf5f5e7);
    g.fillRect(4, 24, 5, 2); // shoe L
    g.fillRect(11, 24, 5, 2); // shoe R
    g.generateTexture('om_player', 20, 26);

    // Platform tile (32x32)
    g.clear();
    g.fillStyle(0x252536);
    g.fillRect(0, 0, 32, 32);
    g.fillStyle(0x8cfa94);
    g.fillRect(0, 0, 32, 4);
    g.fillStyle(0x3d3d5c);
    g.fillRect(0, 4, 32, 2);
    g.fillRect(4, 12, 8, 4);
    g.fillRect(18, 20, 8, 4);
    g.generateTexture('platform_tile', 32, 32);

    // Lab desk platform
    g.clear();
    g.fillStyle(0x4c3a2c);
    g.fillRect(0, 0, 32, 16);
    g.fillStyle(0xffdc70);
    g.fillRect(0, 0, 32, 3);
    g.generateTexture('desk_tile', 32, 16);

    // Collectible: XP Coin / Microcontroller / Coffee
    g.clear();
    g.fillStyle(0xffdc70);
    g.fillRect(4, 2, 10, 14);
    g.fillStyle(0xf5f5e7);
    g.fillRect(7, 5, 4, 8);
    g.generateTexture('item_coin', 18, 18);

    g.clear();
    g.fillStyle(0x2e6b38);
    g.fillRect(2, 2, 16, 14);
    g.fillStyle(0x101015);
    g.fillRect(6, 5, 8, 8);
    g.fillStyle(0x8cfa94);
    g.fillRect(3, 4, 2, 2);
    g.fillRect(3, 12, 2, 2);
    g.fillRect(15, 4, 2, 2);
    g.fillRect(15, 12, 2, 2);
    g.generateTexture('item_mcu', 20, 18);

    g.clear();
    g.fillStyle(0xf5f5e7);
    g.fillRect(4, 4, 10, 12);
    g.fillStyle(0x7a4b2a);
    g.fillRect(5, 5, 8, 4);
    g.fillStyle(0xffdc70);
    g.fillRect(14, 7, 3, 6);
    g.generateTexture('item_coffee', 18, 18);

    // Hazard: Compiler Error / Deadline / Viva
    g.clear();
    g.fillStyle(0xff5555);
    g.fillRect(2, 2, 22, 22);
    g.fillStyle(0x101015);
    g.fillRect(5, 5, 16, 16);
    g.fillStyle(0xff5555);
    g.fillRect(8, 8, 3, 3);
    g.fillRect(15, 8, 3, 3);
    g.fillRect(8, 15, 10, 3);
    g.generateTexture('hazard_bug', 26, 26);

    // Checkpoint flag
    g.clear();
    g.fillStyle(0xf5f5e7);
    g.fillRect(4, 0, 3, 40);
    g.fillStyle(0x9b7ede);
    g.fillRect(7, 2, 18, 12);
    g.fillStyle(0xffdc70);
    g.fillRect(10, 5, 6, 6);
    g.generateTexture('checkpoint_flag', 28, 40);

    // Boss: PROJECT SUBMISSION
    g.clear();
    g.fillStyle(0x9b7ede);
    g.fillRect(0, 0, 64, 64);
    g.fillStyle(0x101015);
    g.fillRect(6, 6, 52, 36);
    g.fillStyle(0xff5555);
    g.fillRect(14, 16, 12, 8);
    g.fillRect(38, 16, 12, 8);
    g.fillRect(16, 30, 32, 6);
    g.fillStyle(0xffdc70);
    g.fillRect(8, 48, 48, 10);
    g.generateTexture('boss_submission', 64, 64);

    g.destroy();
  }

  create() {
    this.createTextures();

    this.worldWidth = 2800;
    this.worldHeight = 460;
    this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);

    this.score = 0;
    this.hp = 3;
    this.bossHp = 3;
    this.isGameOver = false;
    this.isVictory = false;
    this.invulnerableUntil = 0;
    this.respawnPoint = { x: 80, y: 340 };

    // Background environment decorations (classroom -> lab -> submission hall)
    this.drawBackgroundDetails();

    // Platforms
    this.platforms = this.physics.add.staticGroup();
    // Main ground with small gaps
    const groundSegments = [
      [0, 580],
      [660, 1260],
      [1350, 1980],
      [2060, 2800],
    ];
    groundSegments.forEach(([startX, endX]) => {
      for (let x = startX; x < endX; x += 32) {
        this.platforms.create(x + 16, 428, 'platform_tile');
      }
    });

    // Elevated desks & platforms
    const ledges = [
      [240, 340, 3],
      [430, 280, 3],
      [760, 330, 4],
      [980, 260, 3],
      [1160, 320, 3],
      [1440, 330, 4],
      [1660, 255, 3],
      [1860, 315, 3],
      [2160, 330, 3],
      [2340, 265, 3],
    ];
    ledges.forEach(([startX, y, count]) => {
      for (let i = 0; i < count; i += 1) {
        this.platforms.create(startX + i * 32, y, 'desk_tile');
      }
    });

    // Player Om — intentionally small hitbox (14x22)
    this.player = this.physics.add.sprite(80, 340, 'om_player');
    this.player.setScale(1.35);
    this.player.setBounce(0.05);
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(13, 21);
    this.player.body.setOffset(3, 5);

    this.physics.add.collider(this.player, this.platforms);
    this.cameras.main.startFollow(this.player, true, 0.09, 0.09);

    // Checkpoints
    this.checkpoints = this.physics.add.staticGroup();
    const cp1 = this.checkpoints.create(960, 392, 'checkpoint_flag');
    const cp2 = this.checkpoints.create(1920, 392, 'checkpoint_flag');
    cp1.setData('activated', false);
    cp2.setData('activated', false);

    this.physics.add.overlap(this.player, this.checkpoints, (_, flag) => {
      if (!flag.getData('activated')) {
        flag.setData('activated', true);
        flag.setTint(0x8cfa94);
        this.respawnPoint = { x: flag.x, y: flag.y - 30 };
        retroAudio.playCoin();
        this.showFloatingText(flag.x, flag.y - 48, 'CHECKPOINT!', '#8CFA94');
      }
    });

    // Collectibles
    this.collectibles = this.physics.add.group({ allowGravity: false });
    const itemSpots = [
      [260, 300, 'item_mcu', 'MICROCONTROLLER +25'],
      [450, 240, 'item_coffee', 'COFFEE +25'],
      [560, 385, 'item_coin', 'XP COIN +20'],
      [790, 290, 'item_mcu', 'PROJECT FILE +25'],
      [1010, 220, 'item_coin', 'XP COIN +20'],
      [1200, 280, 'item_coffee', 'COFFEE +25'],
      [1480, 290, 'item_mcu', 'COMPONENTS +25'],
      [1690, 215, 'item_coin', 'XP COIN +20'],
      [1900, 275, 'item_coffee', 'COFFEE +25'],
      [2190, 290, 'item_coin', 'XP COIN +20'],
      [2370, 225, 'item_mcu', 'FINAL BACKUP +30'],
    ];

    itemSpots.forEach(([x, y, tex, label]) => {
      const item = this.collectibles.create(x, y, tex);
      item.setData('label', label);
      this.tweens.add({
        targets: item,
        y: y - 6,
        duration: 850,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    });

    this.physics.add.overlap(this.player, this.collectibles, (_, item) => {
      const label = item.getData('label');
      item.destroy();
      this.score += 25;
      retroAudio.playCoin();
      this.showFloatingText(this.player.x, this.player.y - 30, label, '#FFDC70');
      this.syncHud();
    });

    // Hazards / Obstacles
    this.hazards = this.physics.add.group({ allowGravity: false });
    const hazardConfigs = [
      { x: 350, y: 396, label: 'DEADLINE', range: 90, speed: 65 },
      { x: 840, y: 396, label: 'ATTENDANCE', range: 110, speed: 80 },
      { x: 1140, y: 396, label: 'COMPILER ERR', range: 90, speed: 95 },
      { x: 1550, y: 396, label: 'BROKEN WIRE', range: 120, speed: 105 },
      { x: 1760, y: 220, label: 'VIVA QUESTION', range: 70, speed: 90 },
      { x: 2220, y: 396, label: 'MERGE CONFLICT', range: 100, speed: 115 },
    ];

    hazardConfigs.forEach((h) => {
      const mob = this.hazards.create(h.x, h.y, 'hazard_bug');
      mob.body.setSize(18, 18);
      mob.setData('startX', h.x);
      mob.setData('range', h.range);
      mob.setData('speed', h.speed);
      mob.setData('dir', 1);

      const tag = this.add
        .text(h.x, h.y - 24, h.label, {
          fontFamily: '"Press Start 2P", monospace',
          fontSize: '8px',
          color: '#FF5555',
          backgroundColor: '#101015',
          padding: { x: 4, y: 2 },
        })
        .setOrigin(0.5);
      mob.setData('tag', tag);
    });

    this.physics.add.overlap(this.player, this.hazards, () => {
      this.damagePlayer();
    });

    // Final Boss: PROJECT SUBMISSION
    this.boss = this.physics.add.sprite(2620, 380, 'boss_submission');
    this.boss.body.setAllowGravity(false);
    this.boss.body.setImmovable(true);
    this.bossLabel = this.add
      .text(2620, 326, 'BOSS: PROJECT SUBMISSION [HP: 3]', {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '9px',
        color: '#FFDC70',
        backgroundColor: '#101015',
        padding: { x: 6, y: 4 },
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: this.boss,
      y: 365,
      duration: 900,
      yoyo: true,
      repeat: -1,
    });

    this.physics.add.collider(this.player, this.boss, () => {
      if (this.isVictory || this.isGameOver) return;
      // Stomp from above or collide
      if (this.player.body.velocity.y > 40 || this.player.y < this.boss.y - 22) {
        this.player.setVelocityY(-340);
        this.hitBoss();
      } else {
        this.damagePlayer();
      }
    });

    // Keyboard controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.W,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });

    this.syncHud();
  }

  drawBackgroundDetails() {
    const g = this.add.graphics();
    // Zone banners
    const zones = [
      { x: 140, text: 'ZONE 1: CLASSROOM' },
      { x: 960, text: 'ZONE 2: ENGINEERING LAB' },
      { x: 1920, text: 'ZONE 3: SUBMISSION CORRIDOR' },
    ];
    zones.forEach((z) => {
      this.add.text(z.x, 42, z.text, {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '11px',
        color: '#9B7EDE',
      });
    });

    // Subtle background pillars & lab monitors
    for (let x = 120; x < 2700; x += 260) {
      g.fillStyle(0x181824, 1);
      g.fillRect(x, 80, 44, 340);
      g.fillStyle(0x252536, 1);
      g.fillRect(x + 8, 120, 28, 22);
      g.fillStyle(0x8cfa94, 0.35);
      g.fillRect(x + 12, 124, 20, 14);
    }

    // Small pixel-art helper robot decoration
    g.fillStyle(0x9b7ede, 1);
    g.fillRect(720, 384, 22, 24);
    g.fillStyle(0xffdc70, 1);
    g.fillRect(726, 390, 4, 4);
    g.fillRect(734, 390, 4, 4);
  }

  showFloatingText(x, y, text, color) {
    const t = this.add
      .text(x, y, text, {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '9px',
        color,
      })
      .setOrigin(0.5);
    this.tweens.add({
      targets: t,
      y: y - 28,
      alpha: 0,
      duration: 800,
      onComplete: () => t.destroy(),
    });
  }

  damagePlayer() {
    if (this.isGameOver || this.isVictory) return;
    if (this.time.now < this.invulnerableUntil) return;

    this.invulnerableUntil = this.time.now + 1100;
    this.hp -= 1;
    retroAudio.playHit();
    this.cameras.main.shake(180, 0.012);
    this.player.setTint(0xff5555);
    this.time.delayedCall(250, () => {
      if (this.player && this.player.active) this.player.clearTint();
    });
    this.syncHud();

    if (this.hp <= 0) {
      this.isGameOver = true;
      this.physics.pause();
      this.callbacks.onGameOver?.(this.score);
    }
  }

  hitBoss() {
    this.bossHp -= 1;
    this.score += 100;
    retroAudio.playBoss();
    this.cameras.main.shake(160, 0.01);
    this.boss.setTint(0xff5555);
    this.time.delayedCall(180, () => {
      if (this.boss && this.boss.active) this.boss.clearTint();
    });

    this.bossLabel.setText(`BOSS: PROJECT SUBMISSION [HP: ${Math.max(0, this.bossHp)}]`);
    this.syncHud();

    if (this.bossHp <= 0) {
      this.isVictory = true;
      this.boss.destroy();
      this.bossLabel.setText('PROJECT SUBMITTED!');
      retroAudio.playAchievement();
      this.physics.pause();
      this.callbacks.onVictory?.(this.score);
    }
  }

  syncHud() {
    this.callbacks.onHudUpdate?.({
      hp: this.hp,
      score: this.score,
      bossHp: this.bossHp,
    });
  }

  update() {
    if (this.isGameOver || this.isVictory) return;

    // Pitfall check
    if (this.player.y > this.worldHeight - 18) {
      this.damagePlayer();
      if (!this.isGameOver) {
        this.player.setPosition(this.respawnPoint.x, this.respawnPoint.y);
        this.player.setVelocity(0, 0);
      }
    }

    const moveLeft =
      this.cursors.left.isDown || this.keys.left.isDown || this.touchInput.left;
    const moveRight =
      this.cursors.right.isDown || this.keys.right.isDown || this.touchInput.right;
    const jumpPressed =
      this.cursors.up.isDown ||
      this.keys.up.isDown ||
      this.keys.space.isDown ||
      this.touchInput.jump;

    if (moveLeft) {
      this.player.setVelocityX(-215);
      this.player.setFlipX(true);
    } else if (moveRight) {
      this.player.setVelocityX(215);
      this.player.setFlipX(false);
    } else {
      this.player.setVelocityX(0);
    }

    if (jumpPressed && this.player.body.blocked.down) {
      this.player.setVelocityY(-435);
      retroAudio.playJump();
    }

    // Patrol hazards
    this.hazards.getChildren().forEach((mob) => {
      const startX = mob.getData('startX');
      const range = mob.getData('range');
      const speed = mob.getData('speed');
      let dir = mob.getData('dir');

      mob.x += dir * speed * (this.game.loop.delta / 1000);
      if (mob.x > startX + range) {
        mob.x = startX + range;
        dir = -1;
      } else if (mob.x < startX - range) {
        mob.x = startX - range;
        dir = 1;
      }
      mob.setData('dir', dir);
      const tag = mob.getData('tag');
      if (tag) {
        tag.setPosition(mob.x, mob.y - 24);
      }
    });
  }
}
