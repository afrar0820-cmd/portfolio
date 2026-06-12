/**
 * Core Application Interactions - Affrarudeen Portfolio
 * Handles: Boot sequence, Canvas network, Skills animation, Security widgets, Uplink form logic.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Generate mock IP status
    const ipElements = document.querySelectorAll('#current-ip');
    const mockIPs = ['182.74.88.92', '103.88.22.145', '115.244.90.10', '49.207.211.58'];
    const chosenIP = mockIPs[Math.floor(Math.random() * mockIPs.length)];
    ipElements.forEach(el => el.textContent = `NODE: ${chosenIP}`);

    // --- 1. BOOT SEQUENCE SIMULATOR ---
    const bootLoader = document.getElementById('boot-loader');
    const bootLogs = document.getElementById('boot-logs');
    const skipBootBtn = document.getElementById('skip-boot-btn');

    const bootLines = [
        "Initializing SEC_OPS decryption module...",
        "Establishing handshakes with host server...",
        "DECRYPTING SECURITY PROFILE: AFFRARUDEEN",
        "Loading Core Dossier details...",
        "Verifying BCA credentials (TBML College) [OK]",
        "Configuring Livewire Cybersecurity Trainer node modules [OK]",
        "Establishing firewalls & threat mitigation sandboxes...",
        "Threat Assessment: 0% anomalous actions detected.",
        "System: SECURE.",
        "Boot sequence finalized. Launching SOC Dashboard Console..."
    ];

    let currentLineIndex = 0;
    let bootInterval;

    function startBootSequence() {
        bootInterval = setInterval(() => {
            if (currentLineIndex < bootLines.length) {
                const p = document.createElement('div');
                p.className = 'boot-line';
                // Highlight tags
                let text = bootLines[currentLineIndex];
                text = text.replace('[OK]', '<span class="text-glow-green">[OK]</span>');
                text = text.replace('SECURE.', '<span class="text-glow-green">SECURE.</span>');
                text = text.replace('0% anomalous', '<span class="text-glow-green">0% anomalous</span>');
                text = text.replace('AFFRARUDEEN', '<span class="text-glow-cyan">AFFRARUDEEN</span>');
                
                p.innerHTML = `> ${text}`;
                bootLogs.appendChild(p);
                bootLoader.scrollTop = bootLoader.scrollHeight;
                currentLineIndex++;
            } else {
                clearInterval(bootInterval);
                setTimeout(completeBoot, 1000);
            }
        }, 350);
    }

    function completeBoot() {
        clearInterval(bootInterval);
        bootLoader.style.transition = 'opacity 0.6s ease';
        bootLoader.style.opacity = 0;
        setTimeout(() => {
            bootLoader.style.display = 'none';
            // Trigger skills loading after page shows
            animateSkills();
        }, 600);
    }

    skipBootBtn.addEventListener('click', completeBoot);
    startBootSequence();

    // --- 2. CANVAS PARTICLE NETWORK BACKGROUND ---
    const canvas = document.getElementById('cyber-canvas');
    const ctx = canvas.getContext('2d');

    let particlesArray = [];
    const maxParticles = 65;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.directionX = (Math.random() - 0.5) * 0.8;
            this.directionY = (Math.random() - 0.5) * 0.8;
            this.size = Math.random() * 2 + 1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            // alternate colors between green and cyan particle nodes
            ctx.fillStyle = this.directionX > 0 ? '#00f0ff' : '#00ff66';
            ctx.fill();
        }

        update() {
            // Check canvas edges
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Move particle
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particlesArray.push(new Particle());
    }

    // Connect particles with thin cyber-mesh grids
    function connectParticles() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                    + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                
                // Connection distance threshold
                if (distance < (canvas.width / 9) * (canvas.height / 9)) {
                    opacityValue = 1 - (distance / 20000);
                    if (opacityValue < 0) opacityValue = 0;
                    
                    // Connection line color (cyan/green blended)
                    ctx.strokeStyle = `rgba(0, 240, 255, ${opacityValue * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
        requestAnimationFrame(animate);
    }
    animate();

    // --- 3. CORE SKILLS ANIMATOR ---
    function animateSkills() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const target = bar.getAttribute('data-progress');
            bar.style.width = target;
        });
    }

    // --- 4. TOOL A: PASSWORD ENTROPY & AUDITOR ---
    const passwordInput = document.getElementById('password-input');
    const togglePasswordBtn = document.getElementById('toggle-password-visibility');
    const togglePasswordIcon = document.getElementById('toggle-password-icon');
    const strengthBar = document.getElementById('strength-bar');
    const strengthResults = document.getElementById('strength-results');
    const strengthLevelTxt = document.getElementById('strength-level-txt');
    const entropyScoreTxt = document.getElementById('entropy-score-txt');
    const crackTimeTxt = document.getElementById('crack-time-txt');
    const recomTxt = document.getElementById('recom-txt');

    togglePasswordBtn.addEventListener('click', () => {
        const currentType = passwordInput.getAttribute('type');
        if (currentType === 'password') {
            passwordInput.setAttribute('type', 'text');
            togglePasswordIcon.className = 'fa-solid fa-eye';
        } else {
            passwordInput.setAttribute('type', 'password');
            togglePasswordIcon.className = 'fa-solid fa-eye-slash';
        }
    });

    passwordInput.addEventListener('input', () => {
        const value = passwordInput.value;
        if (!value) {
            strengthResults.classList.add('d-none');
            strengthBar.style.width = '0%';
            return;
        }

        strengthResults.classList.remove('d-none');
        
        // Calculate complexity details
        let poolSize = 0;
        if (/[a-z]/.test(value)) poolSize += 26; // Lowercase
        if (/[A-Z]/.test(value)) poolSize += 26; // Uppercase
        if (/[0-9]/.test(value)) poolSize += 10; // Numbers
        if (/[^a-zA-Z0-9]/.test(value)) poolSize += 32; // Special characters

        // Calculate Entropy: E = L * log2(R)
        const entropy = Math.round(value.length * Math.log2(poolSize || 1));
        entropyScoreTxt.textContent = `${entropy} bits`;

        // Determine security level and bar display
        let strength = 'WEAK';
        let barColor = '#ff3366'; // Red
        let barWidth = '25%';
        let styleClass = 'text-glow-red';

        if (entropy >= 35 && entropy < 60) {
            strength = 'MEDIUM';
            barColor = '#ffaa00'; // Amber
            barWidth = '50%';
            styleClass = 'text-glow-amber';
        } else if (entropy >= 60 && entropy < 85) {
            strength = 'STRONG';
            barColor = '#00f0ff'; // Cyan
            barWidth = '75%';
            styleClass = 'text-glow-cyan';
        } else if (entropy >= 85) {
            strength = 'SECURE SYSTEM KEY';
            barColor = '#00ff66'; // Green
            barWidth = '100%';
            styleClass = 'text-glow-green';
        }

        strengthLevelTxt.textContent = strength;
        strengthLevelTxt.className = `fw-bold ${styleClass}`;
        strengthBar.style.width = barWidth;
        strengthBar.style.backgroundColor = barColor;

        // Calculate brute-force crack time estimates
        // Assuming hacker runs 10^10 hashes per second
        const guessesPerSec = 1e10;
        const totalGuesses = Math.pow(2, entropy);
        const secondsToCrack = totalGuesses / guessesPerSec;

        let displayTime = '';
        if (secondsToCrack < 1) {
            displayTime = 'Instant (< 1 second)';
            crackTimeTxt.className = 'text-glow-red';
        } else if (secondsToCrack < 60) {
            displayTime = `${Math.round(secondsToCrack)} seconds`;
            crackTimeTxt.className = 'text-glow-red';
        } else if (secondsToCrack < 3600) {
            displayTime = `${Math.round(secondsToCrack / 60)} minutes`;
            crackTimeTxt.className = 'text-glow-amber';
        } else if (secondsToCrack < 86400) {
            displayTime = `${Math.round(secondsToCrack / 3600)} hours`;
            crackTimeTxt.className = 'text-glow-amber';
        } else if (secondsToCrack < 31536000) {
            displayTime = `${Math.round(secondsToCrack / 86400)} days`;
            crackTimeTxt.className = 'text-glow-cyan';
        } else {
            const years = Math.round(secondsToCrack / 31536000);
            if (years > 1e9) {
                displayTime = `${(years / 1e9).toFixed(1)} billion years`;
            } else if (years > 1e6) {
                displayTime = `${(years / 1e6).toFixed(1)} million years`;
            } else {
                displayTime = `${years} years`;
            }
            crackTimeTxt.className = 'text-glow-green';
        }

        crackTimeTxt.textContent = displayTime;

        // Provide custom suggestions
        let suggestStr = 'Recommendation: ';
        if (value.length < 12) {
            suggestStr += 'Length is critical. Make it at least 12 characters long. ';
        }
        if (poolSize <= 36) {
            suggestStr += 'Add numbers, symbols, or mix upper/lowercase values to expand character search pool. ';
        }
        if (entropy >= 85) {
            suggestStr = 'Vulnerability analysis: EXCELLENT entropy index. Ready for production deployment.';
        }
        recomTxt.textContent = suggestStr;
    });

    // --- 5. TOOL B: MOCK VULNERABILITY SCANNER ---
    const scanDomainInput = document.getElementById('scan-domain-input');
    const startScanBtn = document.getElementById('start-scan-btn');
    const scannerOutput = document.getElementById('scanner-output');

    let isScanning = false;

    startScanBtn.addEventListener('click', () => {
        const inputVal = scanDomainInput.value.trim();
        if (!inputVal) {
            scannerOutput.innerHTML = '<div class="boot-line text-glow-red">> ERROR: No target hostname or IP defined.</div>';
            return;
        }

        if (isScanning) return;
        isScanning = true;
        startScanBtn.disabled = true;
        scannerOutput.innerHTML = '';

        const scanLogs = [
            `[INIT] Launching Security Audit probe against target: ${inputVal}`,
            `[RESOLVING] DNS Lookup for '${inputVal}' in progress...`,
            `[RESOLVING] Address translation: ${inputVal} -> 192.168.${Math.floor(Math.random() * 254) + 1}.${Math.floor(Math.random() * 254) + 1}`,
            `[SCANNING] Initializing syn stealth scan (nmap simulation mode)...`,
            `[SCANNING] Sweeping ports 1-1024 on target server...`,
            `[PORT_FOUND] 22/tcp [SSH] - SSH-2.0-OpenSSH_8.9 (Standard configuration)`,
            `[PORT_FOUND] 80/tcp [HTTP] - Apache/2.4.41 (Proxy Redirect enabled)`,
            `[PORT_FOUND] 443/tcp [HTTPS] - OpenSSL/1.1.1t (Active Secure Sockets)`,
            `[PORT_FOUND] 3000/tcp [DEV] - Node.js development port (Custom listener)`,
            `[AUDITING] Extracting software banners and analyzing vulnerability maps...`,
            `[CVE_CHECK] Comparing active instances against CVE/NVD database schemas...`,
            `[CVE_CHECK] Port 22: SSH Key length: RSA-3072. Secure authentication [OK]`,
            `[CVE_CHECK] Port 3000: Testing API endpoints for NoSQL injection checks...`,
            `[CVE_CHECK] Injection checks complete: 0 injection parameters accepted [OK]`,
            `[INTEGRITY] Reviewing HTTP Headers (CORS, HSTS, XSS-Protection)...`,
            `[RESULT] Audit completed for target node: ${inputVal}`,
            `[RESULT] VULNERABILITY LEVEL: SECURE. 0 vulnerabilities matching CVE thresholds detected.`,
            `[EOF] Security Probe Session closed.`
        ];

        let index = 0;
        function printScanLine() {
            if (index < scanLogs.length) {
                const lineDiv = document.createElement('div');
                lineDiv.className = 'boot-line';
                let txt = scanLogs[index];

                // Decorate log highlights
                if (txt.includes('[INIT]')) txt = `<span class="text-glow-cyan">${txt}</span>`;
                else if (txt.includes('[PORT_FOUND]')) txt = `<span class="text-glow-amber">${txt}</span>`;
                else if (txt.includes('[CVE_CHECK]')) txt = `<span class="text-glow-cyan">${txt}</span>`;
                else if (txt.includes('[RESULT]')) txt = `<span class="text-glow-green fw-bold">${txt}</span>`;
                else if (txt.includes('[EOF]')) txt = `<span class="text-muted">${txt}</span>`;

                lineDiv.innerHTML = `> ${txt}`;
                scannerOutput.appendChild(lineDiv);
                scannerOutput.scrollTop = scannerOutput.scrollHeight;
                index++;
                setTimeout(printScanLine, Math.random() * 500 + 200);
            } else {
                isScanning = false;
                startScanBtn.disabled = false;
            }
        }
        printScanLine();
    });

    // --- 6. SECURE UPLINK ENCRYPTED FORM SUBMISSION ---
    const contactForm = document.getElementById('contact-form');
    const uploadOverlay = document.getElementById('upload-overlay');
    const uploadProgressBar = document.getElementById('upload-progress-bar');
    const progressPercentTxt = document.getElementById('progress-percent-txt');
    const encLog1 = document.getElementById('encryption-log-1');
    const encLog2 = document.getElementById('encryption-log-2');
    const encLog3 = document.getElementById('encryption-log-3');
    const encryptionStatus = document.getElementById('encryption-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading system
        uploadOverlay.classList.remove('d-none');
        uploadOverlay.classList.add('d-flex');
        
        // Reset steps
        encLog1.classList.remove('d-none');
        encLog2.classList.add('d-none');
        encLog3.classList.add('d-none');
        
        let progress = 0;
        const uploadInterval = setInterval(() => {
            progress += 2;
            uploadProgressBar.style.width = `${progress}%`;
            uploadProgressBar.setAttribute('aria-valuenow', progress);
            progressPercentTxt.textContent = `${progress}% Encrypted`;

            if (progress === 30) {
                encLog2.classList.remove('d-none');
            }
            if (progress === 70) {
                encLog3.classList.remove('d-none');
            }

            if (progress >= 100) {
                clearInterval(uploadInterval);
                
                // Update encryption badge in dashboard
                encryptionStatus.textContent = 'SECURE TRANSMISSION ESTABLISHED';
                encryptionStatus.className = 'badge bg-success text-glow-green font-mono';

                setTimeout(() => {
                    alert('SECURE COMMUNICATION ESTABLISHED:\nYour packet data has been encrypted with AES-256 and dispatched to Affrarudeen.');
                    
                    // Reset everything
                    contactForm.reset();
                    uploadOverlay.classList.remove('d-flex');
                    uploadOverlay.classList.add('d-none');
                    uploadProgressBar.style.width = '0%';
                    progressPercentTxt.textContent = '0% Encrypted';
                }, 800);
            }
        }, 60);
    });
});
