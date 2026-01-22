# Projectile Motion Simulator - User Guide

An interactive physics simulation of projectile motion with a neon cyberpunk aesthetic. Experience realistic 2D projectile physics with customizable parameters, trajectory prediction, and visual trails.

## 🚀 Quick Start

1. **Open the Simulation**
   - Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
   - No installation or server required - works directly from the file system

2. **Launch Your First Projectile**
   - Adjust the sliders to set your desired parameters (or use defaults)
   - Click the **"Fire"** button
   - Watch the projectile launch and follow its path!

## 🎮 Controls & Features

### Input Controls (Left Sidebar)

#### **Initial Velocity (v₀)**
- **Range:** 10 - 150 m/s
- **Default:** 50 m/s
- **Effect:** Controls how fast the projectile launches
- **Tip:** Higher velocity = longer range and higher peak

#### **Launch Angle (θ)**
- **Range:** 0° - 90°
- **Default:** 45°
- **Effect:** Controls the launch angle
- **Tip:** 45° typically gives maximum range (in vacuum)
- **Note:** 0° = horizontal, 90° = straight up

#### **Gravity (g)**
- **Range:** 1 - 30 m/s²
- **Default:** 9.81 m/s² (Earth)
- **Effect:** Controls gravitational acceleration
- **Fun Experiments:**
  - **1.6 m/s²** = Moon gravity
  - **9.81 m/s²** = Earth gravity
  - **24.8 m/s²** = Jupiter gravity

#### **Elasticity**
- **Range:** 0 - 1
- **Default:** 0.7
- **Effect:** Controls bounciness when hitting surfaces
- **Values:**
  - **0** = No bounce (stops immediately)
  - **0.7** = Realistic bounce with energy loss
  - **1** = Perfect elastic collision (no energy loss)

### Action Buttons

- **🔥 Fire** - Launches the projectile with current settings
- **🔄 Reset** - Stops and clears the current projectile
- **🧹 Clear Trails** - Removes the path trail while keeping the projectile

### Real-Time Statistics

The stats panel displays live information about the projectile:

- **Height** - Current vertical position above ground (in meters)
- **Distance** - Horizontal distance from launch point (in meters)
- **Time** - Elapsed time since launch (in seconds)
- **Velocity** - Current speed of the projectile (in m/s)

## 🎨 Visual Features

### Trajectory Prediction
- **Dashed blue line** shows the predicted path before launch
- Updates in real-time as you adjust angle and velocity
- Disappears once the projectile is fired

### Path Trail
- **Glowing green trail** follows the projectile as it moves
- Trail fades over time for visual appeal
- Use "Clear Trails" to remove it without resetting

### Cannon Visualization
- **Blue glowing cannon** at the bottom left
- Barrel rotates to show current launch angle
- Visual indicator of launch direction

### Ground Line
- **Neon green line** at the bottom represents the ground
- Projectile bounces off the ground with energy loss

## 🧪 Experiment Ideas

### 1. Maximum Range Test
- Set angle to **45°**
- Gradually increase velocity
- Observe how range increases

### 2. Gravity Comparison
- Launch with Earth gravity (9.81)
- Reset and change to Moon gravity (1.6)
- Compare the trajectories

### 3. Bounce Physics
- Set elasticity to **1.0** (perfect bounce)
- Launch at a low angle
- Watch it bounce multiple times
- Try with **0.3** elasticity to see the difference

### 4. High Angle Launch
- Set angle to **80°**
- Observe the high arc and longer flight time
- Compare with a **20°** launch

### 5. Wall Bouncing
- Launch at extreme angles to hit side walls
- Watch the projectile bounce between walls
- Adjust elasticity to see different bounce patterns

## 🔧 Technical Details

### Physics Engine
- Uses standard kinematic equations for 2D motion
- Implements gravity as constant acceleration
- Collision detection with ground and walls
- Energy loss on bounce (coefficient of restitution)

### Coordinate System
- Canvas Y-axis is inverted (0 at top, height at bottom)
- Physics calculations account for this inversion
- Projectile moves "up" visually when launched

### Performance
- Smooth 60 FPS animation using `requestAnimationFrame`
- Efficient trail rendering with alpha fading
- Real-time parameter updates

## 🎯 Tips & Tricks

1. **Watch the Stats**: The real-time stats help understand the physics
2. **Trail Analysis**: Use the trail to visualize the parabolic path
3. **Parameter Tweaking**: Small adjustments to angle/velocity can have big effects
4. **Multiple Launches**: Fire multiple times to compare different settings
5. **Clear Trails**: Use "Clear Trails" to remove clutter while experimenting

## 🐛 Troubleshooting

**Projectile not launching?**
- Make sure you clicked "Fire" after adjusting parameters
- Check that velocity is set above 10

**Stats showing 0?**
- Stats only update when a projectile is active
- Click "Fire" to launch and see live stats

**Canvas not visible?**
- Ensure your browser window is large enough
- Try refreshing the page
- Check browser console for any errors

**Trail not appearing?**
- Trail only shows while projectile is moving
- Try increasing velocity for a longer trail

## 📝 Notes

- The simulation uses a simplified physics model
- Air resistance is not included
- Collisions are perfectly elastic/inelastic based on elasticity setting
- Time step is capped for stability

## 🌟 Enjoy!

Have fun experimenting with different physics parameters and watching the beautiful neon trails! The simulation is perfect for:
- Learning projectile motion concepts
- Visualizing physics equations
- Experimenting with different gravity environments
- Creating artistic patterns with trails

---

**Built with:** HTML5 Canvas, Vanilla JavaScript (ES6+), CSS3
