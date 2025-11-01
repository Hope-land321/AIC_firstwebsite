// ============================================
// ANIMATION DES PARTICULES EN ARRIÈRE-PLAN
// ============================================

const canvas = document.getElementById('particlesCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    
    // Ajuster la taille du canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Configuration des particules
    const particlesConfig = {
        count: 100,
        maxSpeed: 0.8,
        minRadius: 1.5,
        maxRadius: 4,
        connectionDistance: 180,
        connectionOpacity: 0.4
    };
    
    // Ajouter des formes géométriques technologiques
    const shapes = {
        hexagons: [],
        circuits: [],
        grids: []
    };
    
    // Tableau de particules
    const particles = [];
    
    // Classe Particule
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * particlesConfig.maxSpeed;
            this.vy = (Math.random() - 0.5) * particlesConfig.maxSpeed;
            this.radius = Math.random() * (particlesConfig.maxRadius - particlesConfig.minRadius) + particlesConfig.minRadius;
            this.hue = Math.random() * 60 + 180; // Bleu à cyan
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Rebondir sur les bords
            if (this.x < 0 || this.x > canvas.width) {
                this.vx *= -1;
            }
            if (this.y < 0 || this.y > canvas.height) {
                this.vy *= -1;
            }
            
            // Garder dans les limites
            this.x = Math.max(0, Math.min(canvas.width, this.x));
            this.y = Math.max(0, Math.min(canvas.height, this.y));
        }
        
        draw() {
            const isDarkMode = document.body.classList.contains('dark-mode');
            
            // Effet lumineux pour les particules
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3);
            
            if (isDarkMode) {
                gradient.addColorStop(0, hsla(${this.hue}, 100%, 60%, 0.8));
                gradient.addColorStop(0.5, hsla(${this.hue}, 100%, 50%, 0.4));
                gradient.addColorStop(1, hsla(${this.hue}, 100%, 40%, 0));
            } else {
                gradient.addColorStop(0, hsla(${this.hue}, 80%, 50%, 0.7));
                gradient.addColorStop(0.5, hsla(${this.hue}, 80%, 45%, 0.3));
                gradient.addColorStop(1, hsla(${this.hue}, 80%, 40%, 0));
            }
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius * 3, 0, Math.PI * 2);
            ctx.fill();
            
            // Centre de la particule plus brillant
            ctx.fillStyle = isDarkMode ? hsla(${this.hue}, 100%, 70%, 1) : hsla(${this.hue}, 100%, 60%, 1);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Classe pour les hexagones technologiques
    class TechHexagon {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 40 + 30;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.002;
            this.opacity = Math.random() * 0.3 + 0.1;
        }
        
        update() {
            this.rotation += this.rotationSpeed;
        }
        
        draw() {
            const isDarkMode = document.body.classList.contains('dark-mode');
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            
            ctx.strokeStyle = isDarkMode ? rgba(59, 130, 246, ${this.opacity}) : rgba(37, 99, 235, ${this.opacity});
            ctx.lineWidth = 2;
            
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i;
                const x = Math.cos(angle) * this.size;
                const y = Math.sin(angle) * this.size;
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.closePath();
            ctx.stroke();
            
            ctx.restore();
        }
    }
    
    // Classe pour les circuits électroniques
    class Circuit {
        constructor() {
            this.points = [];
            const numPoints = Math.floor(Math.random() * 3) + 3;
            
            let x = Math.random() * canvas.width;
            let y = Math.random() * canvas.height;
            
            for (let i = 0; i < numPoints; i++) {
                this.points.push({ x, y });
                x += (Math.random() - 0.5) * 150;
                y += (Math.random() - 0.5) * 150;
            }
            
            this.opacity = Math.random() * 0.3 + 0.1;
            this.pulsePhase = Math.random() * Math.PI * 2;
        }
        
        update() {
            this.pulsePhase += 0.02;
        }
        
        draw() {
            const isDarkMode = document.body.classList.contains('dark-mode');
            const pulse = (Math.sin(this.pulsePhase) + 1) / 2;
            
            ctx.strokeStyle = isDarkMode 
                ? rgba(168, 85, 247, ${this.opacity * (0.5 + pulse * 0.5)}) 
                : rgba(147, 51, 234, ${this.opacity * (0.5 + pulse * 0.5)});
            ctx.lineWidth = 1.5;
            
            ctx.beginPath();
            for (let i = 0; i < this.points.length; i++) {
                const point = this.points[i];
                if (i === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }
                
                // Dessiner des petits carrés aux jonctions
                ctx.fillStyle = ctx.strokeStyle;
                ctx.fillRect(point.x - 2, point.y - 2, 4, 4);
            }
            ctx.stroke();
        }
    }
    
    // Grille technologique en arrière-plan
    function drawTechGrid() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        const gridSize = 80;
        
        ctx.strokeStyle = isDarkMode ? 'rgba(59, 130, 246, 0.05)' : 'rgba(37, 99, 235, 0.05)';
        ctx.lineWidth = 1;
        
        // Lignes verticales
        for (let x = 0; x < canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        
        // Lignes horizontales
        for (let y = 0; y < canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }
    
    // Initialiser les particules
    for (let i = 0; i < particlesConfig.count; i++) {
        particles.push(new Particle());
    }
    
    // Initialiser les hexagones
    for (let i = 0; i < 15; i++) {
        shapes.hexagons.push(new TechHexagon());
    }
    
    // Initialiser les circuits
    for (let i = 0; i < 8; i++) {
        shapes.circuits.push(new Circuit());
    }
    
    // Dessiner les connexions entre particules proches
    function drawConnections() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < particlesConfig.connectionDistance) {
                    const opacity = particlesConfig.connectionOpacity * (1 - distance / particlesConfig.connectionDistance);
                    
                    // Créer un gradient pour la ligne
                    const gradient = ctx.createLinearGradient(
                        particles[i].x, particles[i].y,
                        particles[j].x, particles[j].y
                    );
                    
                    if (isDarkMode) {
                        gradient.addColorStop(0, hsla(${particles[i].hue}, 100%, 60%, ${opacity}));
                        gradient.addColorStop(1, hsla(${particles[j].hue}, 100%, 60%, ${opacity}));
                    } else {
                        gradient.addColorStop(0, hsla(${particles[i].hue}, 80%, 50%, ${opacity * 0.8}));
                        gradient.addColorStop(1, hsla(${particles[j].hue}, 80%, 50%, ${opacity * 0.8}));
                    }
                    
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation principale
    function animate() {
        // Effacer le canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Dessiner la grille technologique
        drawTechGrid();
        
        // Dessiner les circuits
        shapes.circuits.forEach(circuit => {
            circuit.update();
            circuit.draw();
        });
        
        // Dessiner les hexagones
        shapes.hexagons.forEach(hexagon => {
            hexagon.update();
            hexagon.draw();
        });
        
        // Dessiner les connexions entre particules
        drawConnections();
        
        // Mettre à jour et dessiner les particules
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Continuer l'animation
        requestAnimationFrame(animate);
    }
    
    // Démarrer l'animation
    animate();
    
    // Effet de souris (optionnel) - les particules fuient la souris
    let mouseX = 0;
    let mouseY = 0;
    let mouseRadius = 100;
    
    canvas.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        particles.forEach(particle => {
            const dx = mouseX - particle.x;
            const dy = mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouseRadius) {
                const force = (mouseRadius - distance) / mouseRadius;
                const angle = Math.atan2(dy, dx);
                particle.vx -= Math.cos(angle) * force * 0.5;
                particle.vy -= Math.sin(angle) * force * 0.5;
            }
        });
    });
    
    // Effet de clic - ajouter des particules temporaires
    canvas.addEventListener('click', (e) => {
        const clickX = e.clientX;
        const clickY = e.clientY;
        
        // Créer 10 particules temporaires
        for (let i = 0; i < 10; i++) {
            const angle = (Math.PI * 2 * i) / 10;
            const speed = 2;
            
            const tempParticle = {
                x: clickX,
                y: clickY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: 2,
                life: 1,
                update() {
                    this.x += this.vx;
                    this.y += this.vy;
                    this.vx *= 0.95;
                    this.vy *= 0.95;
                    this.life -= 0.02;
                },
                draw() {
                    if (this.life > 0) {
                        ctx.fillStyle = rgba(168, 85, 247, ${this.life});
                        ctx.beginPath();
                        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            };
            
            particles.push(tempParticle);
            
            // Supprimer après animation
            setTimeout(() => {
                const index = particles.indexOf(tempParticle);
                if (index > -1) {
                    particles.splice(index, 1);
                }
            }, 1000);
        }
    });
}