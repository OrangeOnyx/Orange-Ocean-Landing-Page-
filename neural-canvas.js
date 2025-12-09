/* ========================================
   NEURAL CANVAS ANIMATION
   Bioluminescent Plankton Neural Network Effect
   ======================================== */

class NeuralCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.connections = [];
        this.mouse = { x: null, y: null, radius: 150 };
        
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    }
    
    resize() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }
    
    init() {
        const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new Particle(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height,
                this.canvas.width,
                this.canvas.height
            ));
        }
    }
    
    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = e.clientX - rect.left;
        this.mouse.y = e.clientY - rect.top;
    }
    
    connect() {
        this.connections = [];
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.connections.push({
                        p1: this.particles[i],
                        p2: this.particles[j],
                        opacity: 1 - (distance / 150)
                    });
                }
            }
        }
    }
    
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections
        this.connections.forEach(conn => {
            this.ctx.beginPath();
            this.ctx.strokeStyle = `rgba(0, 212, 170, ${conn.opacity * 0.3})`;
            this.ctx.lineWidth = 1;
            this.ctx.moveTo(conn.p1.x, conn.p1.y);
            this.ctx.lineTo(conn.p2.x, conn.p2.y);
            this.ctx.stroke();
        });
        
        // Draw particles
        this.particles.forEach(particle => {
            particle.draw(this.ctx, this.mouse);
        });
    }
    
    animate() {
        this.particles.forEach(particle => particle.update());
        this.connect();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(x, y, canvasWidth, canvasHeight) {
        this.x = x;
        this.y = y;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        
        this.baseX = x;
        this.baseY = y;
        
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        
        this.size = Math.random() * 2 + 1;
        this.baseSize = this.size;
        
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
    }
    
    update() {
        // Drift movement
        this.x += this.vx;
        this.y += this.vy;
        
        // Bounce off edges
        if (this.x < 0 || this.x > this.canvasWidth) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvasHeight) this.vy *= -1;
        
        // Gentle return to base position
        const dx = this.baseX - this.x;
        const dy = this.baseY - this.y;
        this.x += dx * 0.001;
        this.y += dy * 0.001;
        
        // Pulsing size (bioluminescent effect)
        this.pulsePhase += this.pulseSpeed;
        this.size = this.baseSize + Math.sin(this.pulsePhase) * 0.5;
    }
    
    draw(ctx, mouse) {
        // Mouse interaction - push away
        if (mouse.x !== null && mouse.y !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                const angle = Math.atan2(dy, dx);
                const force = (mouse.radius - distance) / mouse.radius;
                this.x += Math.cos(angle) * force * 3;
                this.y += Math.sin(angle) * force * 3;
            }
        }
        
        // Draw particle with glow
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size * 3
        );
        
        gradient.addColorStop(0, 'rgba(0, 212, 170, 0.8)');
        gradient.addColorStop(0.5, 'rgba(0, 102, 204, 0.4)');
        gradient.addColorStop(1, 'rgba(0, 102, 204, 0)');
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Core particle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 170, 1)';
        ctx.fill();
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    new NeuralCanvas('neuralCanvas');
});
