/**
 * Vector2 Helper Class
 * Handles 2D vector operations for position and velocity
 */
class Vector2 {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    add(v) {
        return new Vector2(this.x + v.x, this.y + v.y);
    }

    subtract(v) {
        return new Vector2(this.x - v.x, this.y - v.y);
    }

    multiply(scalar) {
        return new Vector2(this.x * scalar, this.y * scalar);
    }

    divide(scalar) {
        return new Vector2(this.x / scalar, this.y / scalar);
    }

    magnitude() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    normalize() {
        const mag = this.magnitude();
        if (mag === 0) return new Vector2(0, 0);
        return this.divide(mag);
    }

    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    copy() {
        return new Vector2(this.x, this.y);
    }
}

/**
 * Projectile Class
 * Represents a ball/projectile with physics properties
 */
class Projectile {
    constructor(x, y, velocity, angle, gravity, elasticity) {
        // Initial position
        this.initialPosition = new Vector2(x, y);
        this.position = new Vector2(x, y);
        
        // Convert angle from degrees to radians
        const angleRad = (angle * Math.PI) / 180;
        
        // Initial velocity components (simplified - no elasticity needed)
        this.velocity = new Vector2(
            velocity * Math.cos(angleRad),
            -velocity * Math.sin(angleRad) // Negative because canvas Y is inverted
        );
        
        this.gravity = gravity;
        
        // State
        this.isActive = true;
        this.time = 0;
        this.trail = [];
        this.maxTrailLength = 200;
        
        // Visual properties
        this.radius = 8;
    }

    update(deltaTime) {
        if (!this.isActive) return;

        // Speed up the simulation
        const speedMultiplier = 5.0;
        const dt = deltaTime * speedMultiplier;
        
        this.time += dt;

        // Simple gravity - just apply downward acceleration
        this.velocity.y += this.gravity * dt;

        // Update position
        const deltaPosition = this.velocity.multiply(dt);
        this.position = this.position.add(deltaPosition);

        // Add to trail
        this.trail.push({
            x: this.position.x,
            y: this.position.y,
            alpha: 1.0
        });

        // Limit trail length
        if (this.trail.length > this.maxTrailLength) {
            this.trail.shift();
        }

        // Fade trail
        this.trail.forEach((point, index) => {
            point.alpha = index / this.trail.length * 0.5;
        });
    }

    checkCollisions(canvasWidth, canvasHeight, groundY) {
        if (!this.isActive) return;

        // Simple ground collision - stop when hitting ground
        if (this.position.y >= groundY - this.radius) {
            this.position.y = groundY - this.radius;
            this.isActive = false;
        }

        // Stop if goes off screen
        if (this.position.x < 0 || this.position.x > canvasWidth || this.position.y < 0) {
            this.isActive = false;
        }
    }

    getCurrentHeight(groundY) {
        return Math.max(0, groundY - this.position.y);
    }

    getDistance() {
        return Math.abs(this.position.x - this.initialPosition.x);
    }

    getCurrentVelocity() {
        return this.velocity.magnitude();
    }

    draw(ctx, groundY) {
        // Draw trail
        if (this.trail.length > 1) {
            ctx.save();
            ctx.strokeStyle = '#00ff88';
            ctx.lineWidth = 2;
            
            for (let i = 1; i < this.trail.length; i++) {
                const prev = this.trail[i - 1];
                const curr = this.trail[i];
                
                ctx.globalAlpha = curr.alpha;
                ctx.beginPath();
                ctx.moveTo(prev.x, prev.y);
                ctx.lineTo(curr.x, curr.y);
                ctx.stroke();
            }
            
            ctx.restore();
        }

        // Draw projectile with glow effect
        ctx.save();
        
        // Outer glow
        const gradient = ctx.createRadialGradient(
            this.position.x, this.position.y, 0,
            this.position.x, this.position.y, this.radius * 3
        );
        gradient.addColorStop(0, 'rgba(0, 255, 136, 0.8)');
        gradient.addColorStop(0.5, 'rgba(0, 255, 136, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, this.radius * 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Main ball
        ctx.fillStyle = '#00ff88';
        ctx.shadowBlur = 0; // Disable shadow for better visibility
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner highlight
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(this.position.x - 3, this.position.y - 3, 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }

    reset(x, y, velocity, angle, gravity, elasticity) {
        this.initialPosition = new Vector2(x, y);
        this.position = new Vector2(x, y);
        
        const angleRad = (angle * Math.PI) / 180;
        this.velocity = new Vector2(
            velocity * Math.cos(angleRad),
            -velocity * Math.sin(angleRad)
        );
        
        this.gravity = gravity;
        this.isActive = true;
        this.time = 0;
        this.trail = [];
    }
}
