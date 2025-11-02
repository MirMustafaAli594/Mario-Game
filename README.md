# Mario-Style Platformer Game

A complete retro platformer game built with HTML5, CSS3, and JavaScript.

## Features

### Player Character
- Mario-like character with simple pixel art style
- Smooth animations for idle, running, and jumping
- Responsive controls with arrow keys and spacebar

### Environment
- Retro pixel-art style backgrounds with clouds and hills
- Multiple floating platforms to jump on
- Scrolling camera that follows the player
- Goal flag at the end of the level

### Collectibles
- Sparkling coins scattered throughout the level
- Coin collection sound effects
- Score system with points for coins and defeating enemies

### Enemies
- Two enemy types: Goomba (brown mushroom) and Koopa (green turtle)
- Enemies patrol back and forth
- Defeat enemies by jumping on them
- Take damage if touching enemies from the side

### Gameplay Mechanics
- **Controls**: Arrow keys (left/right movement), Spacebar (jump)
- Natural gravity and physics system
- Collision detection with platforms, enemies, and collectibles
- Lives system (3 lives, lose life when touching enemies)
- Win condition: reach the flag at the end

### UI/HUD
- Retro pixel-style font (Press Start 2P)
- Score display with 6-digit counter
- Coin counter with animated coin icon
- Lives display with heart symbols
- Game Over and Win screens

### Visual Effects
- Particle effects when collecting coins and defeating enemies
- Smooth camera scrolling
- Animated coin sparkle effects
- Parallax scrolling background elements

### Audio
- 8-bit style sound effects for:
  - Jumping
  - Collecting coins
  - Defeating enemies
- Generated using Web Audio API

## How to Play

1. Open `index.html` in a web browser
2. Use **Arrow Keys** to move left and right
3. Press **Spacebar** to jump
4. Collect coins for points
5. Jump on enemies to defeat them
6. Reach the red flag at the end to win
7. Avoid touching enemies from the side (you'll lose a life)

## File Structure

```
mario-game/
├── index.html          # Main game file
├── css/
│   └── style.css      # Game styling
├── js/
│   └── game.js        # Game logic and mechanics
├── sprites/           # Character and object sprites (placeholder)
├── tilesets/          # Environment tiles (placeholder)
└── sounds/            # Audio files (placeholder)
```

## Technical Implementation

- **HTML5 Canvas** for game rendering
- **CSS3** for UI styling and animations
- **Vanilla JavaScript** for game logic
- **Web Audio API** for sound generation
- Modular code structure for easy expansion

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Canvas
- CSS3 Flexbox
- ES6 JavaScript features
- Web Audio API

## Future Enhancements

- Add more enemy types
- Implement power-ups (mushrooms, fire flowers)
- Add multiple levels
- Include background music
- Add more visual effects and animations
- Implement local high score storage

Enjoy playing your retro platformer adventure!
