/**
 * Main Application Script
 * Handles canvas setup, physics simulation, rendering, and UI controls
 */

class ProjectileSimulator {
    constructor() {
        // Canvas setup
        this.canvas = document.getElementById('canvas');
        if (!this.canvas) {
            console.error('Canvas element not found!');
            return;
        }
        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) {
            console.error('Could not get 2D context!');
            return;
        }
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Physics parameters
        this.velocity = 50;
        this.angle = 45;
        this.gravity = 9.8; // Fixed gravity (m/s²)
        this.elasticity = 0.7; // Not used in simplified physics, but kept for UI

        // Simulation state
        this.projectile = null;
        this.isRunning = false;
        this.lastTime = null;
        this.groundY = this.canvas.height - 50;
        this.cannonX = 50;
        this.cannonY = this.groundY - 8; // Start projectile above ground (accounting for radius)
        
        // Store final stats when projectile stops
        this.finalStats = { height: 0, distance: 0, time: 0, velocity: 0 };

        // UI elements
        this.setupUI();

        // Start render loop
        requestAnimationFrame((time) => this.animate(time));
    }

    resizeCanvas() {
        const container = this.canvas.parentElement;
        if (!container) return;
        
        const width = container.clientWidth || 800;
        const height = container.clientHeight || 600;
        
        // Only resize if dimensions are valid
        if (width > 0 && height > 0) {
            this.canvas.width = width;
            this.canvas.height = height;
            this.groundY = this.canvas.height - 50;
            this.cannonY = this.groundY - 8; // Start projectile above ground (accounting for radius)
        }
    }

    setupUI() {
        // Velocity slider
        const velocitySlider = document.getElementById('velocity');
        const velocityValue = document.getElementById('velocity-value');
        velocitySlider.addEventListener('input', (e) => {
            this.velocity = parseFloat(e.target.value);
            velocityValue.textContent = this.velocity;
            this.updateTrajectory();
        });

        // Angle slider
        const angleSlider = document.getElementById('angle');
        const angleValue = document.getElementById('angle-value');
        angleSlider.addEventListener('input', (e) => {
            this.angle = parseFloat(e.target.value);
            angleValue.textContent = this.angle;
            this.updateTrajectory();
        });

        // Fire button
        document.getElementById('fire-btn').addEventListener('click', () => {
            this.fire();
        });

        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.reset();
        });

        // Clear trails button
        document.getElementById('clear-btn').addEventListener('click', () => {
            this.clearTrails();
        });
    }

    fire() {
        if (this.isRunning && this.projectile) {
            // Reset existing projectile
            this.projectile.reset(
                this.cannonX,
                this.cannonY,
                this.velocity,
                this.angle,
                this.gravity,
                this.elasticity
            );
        } else {
            // Create new projectile
            this.projectile = new Projectile(
                this.cannonX,
                this.cannonY,
                this.velocity,
                this.angle,
                this.gravity,
                this.elasticity
            );
        }
        this.isRunning = true;
        // Don't reset lastTime here - let animate handle it
    }

    reset() {
        this.isRunning = false;
        this.projectile = null;
        this.finalStats = { height: 0, distance: 0, time: 0, velocity: 0 };
        this.updateStats(0, 0, 0, 0);
    }

    clearTrails() {
        if (this.projectile) {
            this.projectile.trail = [];
        }
    }

    updateTrajectory() {
        // This will be called during render to show predicted path
    }

    calculateTrajectory() {
        // Calculate predicted trajectory path
        const angleRad = (this.angle * Math.PI) / 180;
        const vx = this.velocity * Math.cos(angleRad);
        const vy = -this.velocity * Math.sin(angleRad); // Negative for canvas Y

        const points = [];
        let x = this.cannonX;
        let y = this.cannonY; // Use cannonY which is already adjusted above ground
        let vxCurrent = vx;
        let vyCurrent = vy;
        const dt = 0.05; // Time step for prediction

        // Simulate trajectory until it hits ground or goes off screen
        for (let t = 0; t < 10; t += dt) {
            points.push({ x, y });

            // Update position
            x += vxCurrent * dt;
            y += vyCurrent * dt + 0.5 * this.gravity * dt * dt;
            vyCurrent += this.gravity * dt;

            // Stop if hits ground or goes off screen
            if (y >= this.groundY || x < 0 || x > this.canvas.width) {
                break;
            }
        }

        return points;
    }

    drawCannon() {
        if (!this.ctx || this.groundY === undefined || this.cannonX === undefined) return;
        
        const angleRad = (this.angle * Math.PI) / 180;
        const cannonLength = 40;
        const cannonBaseY = this.groundY; // Draw cannon base at ground level
        const endX = this.cannonX + cannonLength * Math.cos(angleRad);
        const endY = cannonBaseY - cannonLength * Math.sin(angleRad);

        this.ctx.save();
        
        // Draw cannon base
        this.ctx.fillStyle = '#666666';
        this.ctx.beginPath();
        this.ctx.arc(this.cannonX, cannonBaseY, 15, 0, Math.PI * 2);
        this.ctx.fill();

        // Draw cannon barrel
        this.ctx.strokeStyle = '#00d4ff';
        this.ctx.lineWidth = 8;
        this.ctx.lineCap = 'round';
        this.ctx.shadowBlur = 0; // Disable shadow for better visibility
        this.ctx.beginPath();
        this.ctx.moveTo(this.cannonX, cannonBaseY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();

        // Draw cannon tip
        this.ctx.fillStyle = '#00d4ff';
        this.ctx.beginPath();
        this.ctx.arc(endX, endY, 5, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();
    }

    drawGround() {
        if (!this.ctx || this.groundY === undefined || !this.canvas) return;
        
        this.ctx.save();
        
        // Ground fill
        this.ctx.fillStyle = 'rgba(0, 255, 136, 0.2)';
        this.ctx.fillRect(0, this.groundY, this.canvas.width, this.canvas.height - this.groundY);
        
        // Ground line
        this.ctx.strokeStyle = '#00ff88';
        this.ctx.lineWidth = 4;
        this.ctx.shadowBlur = 0; // Disable shadow for better visibility
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.groundY);
        this.ctx.lineTo(this.canvas.width, this.groundY);
        this.ctx.stroke();
        
        this.ctx.restore();
    }

    drawTrajectory() {
        if (this.isRunning && this.projectile) return; // Don't show prediction while running

        const trajectory = this.calculateTrajectory();
        if (trajectory.length < 2) return;

        this.ctx.save();
        this.ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(trajectory[0].x, trajectory[0].y);

        for (let i = 1; i < trajectory.length; i++) {
            this.ctx.lineTo(trajectory[i].x, trajectory[i].y);
        }

        this.ctx.stroke();
        this.ctx.restore();
    }

    updateStats(height = null, distance = null, time = null, velocity = null) {
        // If values are explicitly provided, use them; otherwise calculate from projectile
        if (height === null || distance === null || time === null || velocity === null) {
            if (this.projectile && this.isRunning && this.projectile.isActive) {
                // Update stats from active projectile
                height = this.projectile.getCurrentHeight(this.groundY);
                distance = this.projectile.getDistance();
                time = this.projectile.time;
                velocity = this.projectile.getCurrentVelocity();
                // Store these as final stats
                this.finalStats = { height, distance, time, velocity };
            } else if (this.projectile && !this.projectile.isActive) {
                // Use stored final stats when projectile is inactive
                height = this.finalStats.height;
                distance = this.finalStats.distance;
                time = this.finalStats.time;
                velocity = this.finalStats.velocity;
            } else {
                // No projectile, show zeros
                height = 0;
                distance = 0;
                time = 0;
                velocity = 0;
            }
        }

        document.getElementById('height-stat').textContent = height.toFixed(2);
        document.getElementById('distance-stat').textContent = distance.toFixed(2);
        document.getElementById('time-stat').textContent = time.toFixed(2);
        document.getElementById('velocity-stat').textContent = velocity.toFixed(2);
    }

    update(deltaTime) {
        if (this.isRunning && this.projectile && this.projectile.isActive) {
            this.projectile.update(deltaTime);
            this.projectile.checkCollisions(this.canvas.width, this.canvas.height, this.groundY);
            this.updateStats();
        } else if (this.isRunning && this.projectile && !this.projectile.isActive) {
            // Projectile has stopped - keep final stats visible
            this.isRunning = false;
            this.updateStats(); // This will use the stored finalStats
        }
    }

    render() {
        // Ensure canvas has valid dimensions
        if (!this.canvas || !this.ctx) return;
        
        if (this.canvas.width === 0 || this.canvas.height === 0) {
            this.resizeCanvas();
            // If still invalid, skip rendering
            if (this.canvas.width === 0 || this.canvas.height === 0) {
                return;
            }
        }

        // Clear canvas
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw ground
        this.drawGround();

        // Draw predicted trajectory (ghost line)
        this.drawTrajectory();

        // Draw cannon
        this.drawCannon();

        // Draw projectile
        if (this.projectile && this.isRunning) {
            this.projectile.draw(this.ctx, this.groundY);
        }
    }

    animate(currentTime) {
        if (!this.canvas || !this.ctx) {
            requestAnimationFrame((time) => this.animate(time));
            return;
        }
        
        // Calculate delta time properly
        if (this.lastTime === null) {
            this.lastTime = currentTime || performance.now();
        }
        
        const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.1); // Cap at 100ms
        this.lastTime = currentTime;

        this.update(deltaTime);
        this.render();

        requestAnimationFrame((time) => this.animate(time));
    }
}

// Initialize simulator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProjectileSimulator();
});
