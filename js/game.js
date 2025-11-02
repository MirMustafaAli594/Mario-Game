// Game setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game state
let gameState = 'playing'; // playing, gameOver, won
let camera = { x: 0, y: 0 };
let score = 0;
let coins = 0;
let lives = 3;

// Input handling
const keys = {};
document.addEventListener('keydown', (e) => keys[e.code] = true);
document.addEventListener('keyup', (e) => keys[e.code] = false);

// Player object
const player = {
    x: 100,
    y: 200,
    width: 32,
    height: 32,
    vx: 0,
    vy: 0,
    grounded: false,
    speed: 4,
    jumpPower: 12,
    color: '#FF6B6B',
    animFrame: 0,
    animTimer: 0,
    facing: 1, // 1 = right, -1 = left
    
    update() {
        // Handle input
        if (keys['ArrowLeft']) {
            this.vx = -this.speed;
            this.facing = -1;
            this.animTimer++;
        } else if (keys['ArrowRight']) {
            this.vx = this.speed;
            this.facing = 1;
            this.animTimer++;
        } else {
            this.vx *= 0.8;
            this.animTimer = 0;
        }
        
        if (keys['Space'] && this.grounded) {
            this.vy = -this.jumpPower;
            this.grounded = false;
            playSound('jump');
        }
        
        // Apply gravity
        this.vy += 0.5;
        
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        
        // Animation
        if (this.animTimer > 0) {
            this.animFrame = Math.floor(this.animTimer / 10) % 2;
        } else {
            this.animFrame = 0;
        }
        
        // Collision with ground
        if (this.y > canvas.height - 100) {
            this.y = canvas.height - 100;
            this.vy = 0;
            this.grounded = true;
        }
        
        // Collision with platforms
        platforms.forEach(platform => {
            if (this.x < platform.x + platform.width &&
                this.x + this.width > platform.x &&
                this.y < platform.y + platform.height &&
                this.y + this.height > platform.y) {
                
                if (this.vy > 0 && this.y < platform.y) {
                    this.y = platform.y - this.height;
                    this.vy = 0;
                    this.grounded = true;
                }
            }
        });
        
        // Check coin collection
        gameCoins.forEach((coin, index) => {
            if (!coin.collected &&
                this.x < coin.x + coin.width &&
                this.x + this.width > coin.x &&
                this.y < coin.y + coin.height &&
                this.y + this.height > coin.y) {
                
                coin.collected = true;
                coins++;
                score += 100;
                playSound('coin');
                createParticles(coin.x + coin.width/2, coin.y + coin.height/2, '#FFD700');
            }
        });
        
        // Check enemy collision
        enemies.forEach(enemy => {
            if (!enemy.defeated &&
                this.x < enemy.x + enemy.width &&
                this.x + this.width > enemy.x &&
                this.y < enemy.y + enemy.height &&
                this.y + this.height > enemy.y) {
                
                if (this.vy > 0 && this.y < enemy.y - 10) {
                    // Stomp enemy
                    enemy.defeated = true;
                    this.vy = -8;
                    score += 200;
                    playSound('stomp');
                    createParticles(enemy.x + enemy.width/2, enemy.y, '#8B4513');
                } else {
                    // Take damage
                    lives--;
                    if (lives <= 0) {
                        gameState = 'gameOver';
                    } else {
                        this.x = 100;
                        this.y = 200;
                    }
                }
            }
        });
        
        // Check win condition
        if (this.x > 1400) {
            gameState = 'won';
        }
        
        // Update camera
        camera.x = this.x - canvas.width / 2;
        if (camera.x < 0) camera.x = 0;
        if (camera.x > 800) camera.x = 800;
    },
    
    draw() {
        ctx.save();
        ctx.translate(-camera.x, 0);
        
        // Draw player as simple colored rectangle with face
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // Draw face
        ctx.fillStyle = '#000';
        const eyeY = this.y + 8;
        ctx.fillRect(this.x + 8, eyeY, 4, 4);
        ctx.fillRect(this.x + 20, eyeY, 4, 4);
        
        // Draw mustache
        ctx.fillRect(this.x + 10, this.y + 18, 12, 3);
        
        ctx.restore();
    }
};

// Platforms
const platforms = [
    { x: 300, y: 250, width: 100, height: 20 },
    { x: 500, y: 200, width: 100, height: 20 },
    { x: 700, y: 150, width: 100, height: 20 },
    { x: 900, y: 200, width: 100, height: 20 },
    { x: 1100, y: 250, width: 100, height: 20 },
];

// Coins
const gameCoins = [
    { x: 200, y: 250, width: 16, height: 16, collected: false },
    { x: 350, y: 200, width: 16, height: 16, collected: false },
    { x: 550, y: 150, width: 16, height: 16, collected: false },
    { x: 750, y: 100, width: 16, height: 16, collected: false },
    { x: 950, y: 150, width: 16, height: 16, collected: false },
    { x: 1150, y: 200, width: 16, height: 16, collected: false },
];

// Enemies
const enemies = [
    { x: 400, y: 268, width: 24, height: 24, vx: -1, defeated: false, type: 'goomba' },
    { x: 600, y: 268, width: 24, height: 24, vx: 1, defeated: false, type: 'koopa' },
    { x: 800, y: 268, width: 24, height: 24, vx: -1, defeated: false, type: 'goomba' },
];

// Particles
const particles = [];

function createParticles(x, y, color) {
    for (let i = 0; i < 8; i++) {
        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            life: 30,
            color: color
        });
    }
}

// Sound system (simple beep sounds)
function playSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
        case 'jump':
            oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.1);
            break;
        case 'coin':
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
            break;
        case 'stomp':
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.2);
            break;
    }
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// Update enemies
function updateEnemies() {
    enemies.forEach(enemy => {
        if (!enemy.defeated) {
            enemy.x += enemy.vx;
            
            // Reverse direction at edges or platforms
            if (enemy.x <= 0 || enemy.x >= 1200) {
                enemy.vx *= -1;
            }
            
            // Check platform edges
            let onPlatform = false;
            platforms.forEach(platform => {
                if (enemy.x + enemy.width > platform.x &&
                    enemy.x < platform.x + platform.width &&
                    enemy.y + enemy.height >= platform.y &&
                    enemy.y + enemy.height <= platform.y + 20) {
                    onPlatform = true;
                }
            });
            
            if (!onPlatform && enemy.y >= canvas.height - 124) {
                enemy.vx *= -1;
            }
        }
    });
}

// Update particles
function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.2;
        particle.life--;
        
        if (particle.life <= 0) {
            particles.splice(i, 1);
        }
    }
}

// Draw functions
function drawBackground() {
    // Sky gradient already set in CSS
    
    // Draw clouds
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 5; i++) {
        const x = i * 300 + 100 - camera.x * 0.5;
        drawCloud(x, 50 + i * 20);
    }
    
    // Draw hills
    ctx.fillStyle = '#90EE90';
    for (let i = 0; i < 3; i++) {
        const x = i * 400 + 200 - camera.x * 0.3;
        drawHill(x, canvas.height - 150);
    }
}

function drawCloud(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.arc(x + 25, y, 25, 0, Math.PI * 2);
    ctx.arc(x + 50, y, 20, 0, Math.PI * 2);
    ctx.arc(x + 25, y - 15, 20, 0, Math.PI * 2);
    ctx.fill();
}

function drawHill(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 80, 0, Math.PI, true);
    ctx.fill();
}

function drawPlatforms() {
    ctx.save();
    ctx.translate(-camera.x, 0);
    
    platforms.forEach(platform => {
        // Platform
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        
        // Platform top
        ctx.fillStyle = '#90EE90';
        ctx.fillRect(platform.x, platform.y - 5, platform.width, 5);
    });
    
    ctx.restore();
}

function drawGround() {
    ctx.save();
    ctx.translate(-camera.x, 0);
    
    // Ground
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(0, canvas.height - 100, 1600, 100);
    
    // Grass
    ctx.fillStyle = '#90EE90';
    ctx.fillRect(0, canvas.height - 105, 1600, 5);
    
    // Goal flag
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(1450, canvas.height - 200, 5, 100);
    ctx.fillRect(1455, canvas.height - 200, 30, 20);
    
    ctx.restore();
}

function drawCoins() {
    ctx.save();
    ctx.translate(-camera.x, 0);
    
    gameCoins.forEach(coin => {
        if (!coin.collected) {
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(coin.x, coin.y, coin.width, coin.height);
            
            // Sparkle effect
            const sparkle = Math.sin(Date.now() * 0.01) * 0.3 + 0.7;
            ctx.globalAlpha = sparkle;
            ctx.fillStyle = '#FFFF00';
            ctx.fillRect(coin.x + 2, coin.y + 2, coin.width - 4, coin.height - 4);
            ctx.globalAlpha = 1;
        }
    });
    
    ctx.restore();
}

function drawEnemies() {
    ctx.save();
    ctx.translate(-camera.x, 0);
    
    enemies.forEach(enemy => {
        if (!enemy.defeated) {
            if (enemy.type === 'goomba') {
                ctx.fillStyle = '#8B4513';
                ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
                
                // Eyes
                ctx.fillStyle = '#000';
                ctx.fillRect(enemy.x + 4, enemy.y + 4, 3, 3);
                ctx.fillRect(enemy.x + 17, enemy.y + 4, 3, 3);
                
                // Frown
                ctx.fillRect(enemy.x + 8, enemy.y + 15, 8, 2);
            } else {
                ctx.fillStyle = '#228B22';
                ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
                
                // Shell pattern
                ctx.fillStyle = '#006400';
                ctx.fillRect(enemy.x + 2, enemy.y + 2, enemy.width - 4, enemy.height - 4);
                
                // Eyes
                ctx.fillStyle = '#000';
                ctx.fillRect(enemy.x + 4, enemy.y + 4, 3, 3);
                ctx.fillRect(enemy.x + 17, enemy.y + 4, 3, 3);
            }
        }
    });
    
    ctx.restore();
}

function drawParticles() {
    ctx.save();
    ctx.translate(-camera.x, 0);
    
    particles.forEach(particle => {
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.life / 30;
        ctx.fillRect(particle.x, particle.y, 3, 3);
    });
    
    ctx.globalAlpha = 1;
    ctx.restore();
}

// Update HUD
function updateHUD() {
    document.getElementById('score').textContent = score.toString().padStart(6, '0');
    document.getElementById('coins').textContent = coins.toString().padStart(2, '0');
    document.getElementById('lives').textContent = '♥'.repeat(lives);
}

// Game loop
function gameLoop() {
    if (gameState === 'playing') {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update
        player.update();
        updateEnemies();
        updateParticles();
        
        // Draw
        drawBackground();
        drawGround();
        drawPlatforms();
        drawCoins();
        drawEnemies();
        drawParticles();
        player.draw();
        
        updateHUD();
    } else if (gameState === 'gameOver') {
        document.getElementById('gameOver').classList.remove('hidden');
    } else if (gameState === 'won') {
        document.getElementById('winScreen').classList.remove('hidden');
    }
    
    requestAnimationFrame(gameLoop);
}

// Restart game
function restartGame() {
    gameState = 'playing';
    score = 0;
    coins = 0;
    lives = 3;
    player.x = 100;
    player.y = 200;
    player.vx = 0;
    player.vy = 0;
    camera.x = 0;
    
    // Reset coins
    gameCoins.forEach(coin => coin.collected = false);
    
    // Reset enemies
    enemies.forEach(enemy => enemy.defeated = false);
    
    // Clear particles
    particles.length = 0;
    
    // Hide screens
    document.getElementById('gameOver').classList.add('hidden');
    document.getElementById('winScreen').classList.add('hidden');
}

// Start game
gameLoop();
