# Ninja Adventure: A 2D Platformer Game

Welcome to **Ninja Adventure**, a classic 2D platformer game built entirely with HTML, CSS, and vanilla JavaScript. This project showcases the fundamentals of game development, including a game loop, sprite animations, physics, and collision detection, all rendered on an HTML5 Canvas.

![Game Screenshot](GAME%20LOOP/resource/background.jpg)

## Description

In this game, the player controls a ninja character with the goal of surviving as long as possible by jumping over obstacles that move across the screen. The game tracks the player's score based on the distance covered and features a life system. The game ends when the player runs out of lives.

## Features

-   **Dynamic Game Loop**: The game runs on a core `update` function that continuously redraws the game state, creating smooth motion.
-   **Player Controls**: Intuitive keyboard controls for player movement:
    -   **Left/Right Arrow Keys**: Move the character.
    -   **Spacebar**: Make the character jump.
-   **Sprite Animations**: The player character has fluid, sprite-based animations for various actions, including:
    -   Idle
    -   Running
    -   Jumping
    -   Attacking
    -   Dying
-   **Physics Engine**: A simple physics engine simulates gravity, causing the player to fall after a jump.
-   **Obstacle Generation**: The game randomly generates and animates obstacles that move towards the player, increasing the challenge.
-   **Collision Detection**: The system accurately detects collisions between the player and obstacles, resulting in a loss of life.
-   **Scoring & Lives System**:
    -   The score increases as the player successfully avoids obstacles.
    -   The player starts with a set number of lives, which decrease upon collision.
-   **Sound Effects**: The game includes basic sound effects for running, jumping, and when the character dies, enhancing the player experience.

## Tech Stack

-   **Frontend**: HTML5, CSS3, JavaScript (ES6)
-   **Graphics**: HTML5 Canvas API for 2D rendering.
-   **Audio**: Native HTML `Audio` API for sound effects.

## How to Play

1.  Clone this repository to your local machine:
    ```bash
    git clone [https://github.com/your-username/your-repository-name.git](https://github.com/your-username/your-repository-name.git)
    ```
2.  Navigate to the project directory.
3.  Open the `index.html` file in any modern web browser (like Chrome, Firefox, or Edge).

The game will start automatically. Enjoy!
