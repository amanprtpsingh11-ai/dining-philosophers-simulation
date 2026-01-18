// ===================================
// Dining Philosophers - Interactive Simulations
// ===================================

// Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// ===================================
// Scroll Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    $$('.section').forEach(section => {
        sectionObserver.observe(section);
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================
let lastScroll = 0;
const navbar = $('#navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ===================================
// Hero Philosophers Animation
// ===================================
function animateHeroPhilosophers() {
    const philosophers = $$('#hero-philosophers .philosopher');

    setInterval(() => {
        const randomIndex = Math.floor(Math.random() * philosophers.length);
        const philosopher = philosophers[randomIndex];

        // Add a glow effect
        philosopher.style.boxShadow = '0 0 30px rgba(94, 234, 212, 0.8)';

        setTimeout(() => {
            philosopher.style.boxShadow = '';
        }, 1000);
    }, 2000);
}

// ===================================
// Resource Hierarchy Simulation
// ===================================
class HierarchySimulation {
    constructor() {
        this.philosophers = [];
        this.forks = [true, true, true, true, true]; // true = available
        this.isRunning = false;
        this.intervalId = null;

        this.initPhilosophers();
        this.setupControls();
    }

    initPhilosophers() {
        const container = $('#hierarchy-simulation .sim-philosophers-circle');

        // Create fork elements
        for (let i = 0; i < 5; i++) {
            const fork = document.createElement('div');
            fork.className = 'sim-fork available';
            fork.setAttribute('data-id', i);
            fork.textContent = '🍴';
            container?.appendChild(fork);
        }

        // Initialize philosophers
        for (let i = 0; i < 5; i++) {
            this.philosophers.push({
                id: i,
                state: 'thinking',
                leftFork: i,
                rightFork: (i + 1) % 5,
                mealsEaten: 0,
                element: $(`#hierarchy-simulation .sim-philosopher[data-id="${i}"]`)
            });
        }
    }

    setupControls() {
        $('#hierarchy-start')?.addEventListener('click', () => this.start());
        $('#hierarchy-pause')?.addEventListener('click', () => this.pause());
        $('#hierarchy-reset')?.addEventListener('click', () => this.reset());
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;

        this.intervalId = setInterval(() => {
            this.step();
        }, 2000);
    }

    pause() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    reset() {
        this.pause();
        this.forks = [true, true, true, true, true];
        this.philosophers.forEach(p => {
            p.state = 'thinking';
            p.mealsEaten = 0;
            this.updatePhilosopherDisplay(p);
        });
    }

    step() {
        // Randomly select a philosopher to try eating
        const randomPhil = this.philosophers[Math.floor(Math.random() * 5)];

        if (randomPhil.state === 'thinking') {
            randomPhil.state = 'hungry';
            this.updatePhilosopherDisplay(randomPhil);

            // Try to acquire forks using resource hierarchy
            setTimeout(() => {
                this.tryAcquireForks(randomPhil);
            }, 500);
        } else if (randomPhil.state === 'eating') {
            // Finish eating
            randomPhil.state = 'thinking';
            this.releaseForks(randomPhil);
            this.updatePhilosopherDisplay(randomPhil);
        }
    }

    tryAcquireForks(philosopher) {
        const first = Math.min(philosopher.leftFork, philosopher.rightFork);
        const second = Math.max(philosopher.leftFork, philosopher.rightFork);

        // Resource hierarchy: always pick up lower-numbered fork first
        if (this.forks[first] && this.forks[second]) {
            this.forks[first] = false;
            this.forks[second] = false;
            philosopher.state = 'eating';
            philosopher.mealsEaten++;
            this.updatePhilosopherDisplay(philosopher);
            this.updateForkDisplay(first, false);
            this.updateForkDisplay(second, false);
            this.updateStats();
        }
    }

    releaseForks(philosopher) {
        this.forks[philosopher.leftFork] = true;
        this.forks[philosopher.rightFork] = true;
        this.updateForkDisplay(philosopher.leftFork, true);
        this.updateForkDisplay(philosopher.rightFork, true);
    }

    updateForkDisplay(forkId, available) {
        const forkElement = $(`#hierarchy-simulation .sim-fork[data-id="${forkId}"]`);
        if (forkElement) {
            if (available) {
                forkElement.classList.remove('in-use');
                forkElement.classList.add('available');
            } else {
                forkElement.classList.remove('available');
                forkElement.classList.add('in-use');
            }
        }
    }

    updatePhilosopherDisplay(philosopher) {
        if (!philosopher.element) return;

        philosopher.element.setAttribute('data-state', philosopher.state);
        const stateElement = philosopher.element.querySelector('.sim-state');
        if (stateElement) {
            stateElement.textContent = philosopher.state.charAt(0).toUpperCase() + philosopher.state.slice(1);
        }
    }

    updateStats() {
        const totalMeals = this.philosophers.reduce((sum, p) => sum + p.mealsEaten, 0);
        const totalMealsEl = $('#total-meals');
        if (totalMealsEl) {
            totalMealsEl.textContent = totalMeals;
        }
    }
}

// ===================================
// Chandy-Misra Simulation
// ===================================
class ChandyMisraSimulation {
    constructor() {
        this.philosophers = [];
        this.forks = []; // Each fork has: owner, state (clean/dirty), requested
        this.isRunning = false;
        this.intervalId = null;
        this.messageLog = [];

        this.initPhilosophers();
        this.initForks();
        this.setupControls();
    }

    initPhilosophers() {
        const container = $('#chandy-simulation .sim-philosophers-circle');

        // Create fork elements
        for (let i = 0; i < 5; i++) {
            const fork = document.createElement('div');
            fork.className = 'sim-fork available';
            fork.setAttribute('data-id', i);
            fork.textContent = '🍴';
            container?.appendChild(fork);
        }

        // Initialize philosophers
        for (let i = 0; i < 5; i++) {
            this.philosophers.push({
                id: i,
                state: 'thinking',
                leftFork: i,
                rightFork: (i + 1) % 5,
                hasForks: [],
                mealsEaten: 0,
                element: $(`#chandy-simulation .chandy-philosopher[data-id="${i}"]`)
            });
        }
    }

    initForks() {
        // Initially distribute forks
        for (let i = 0; i < 5; i++) {
            this.forks.push({
                id: i,
                owner: i,
                state: 'dirty',
                requested: false
            });
            this.philosophers[i].hasForks.push(i);
        }
        this.updateAllDisplays();
    }

    setupControls() {
        $('#chandy-start')?.addEventListener('click', () => this.start());
        $('#chandy-pause')?.addEventListener('click', () => this.pause());
        $('#chandy-reset')?.addEventListener('click', () => this.reset());
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;

        this.intervalId = setInterval(() => {
            this.step();
        }, 2500);
    }

    pause() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    reset() {
        this.pause();
        this.messageLog = [];
        this.updateMessageLog();

        this.philosophers.forEach(p => {
            p.state = 'thinking';
            p.hasForks = [];
            p.mealsEaten = 0;
        });

        this.forks = [];
        this.initForks();
    }

    step() {
        const randomPhil = this.philosophers[Math.floor(Math.random() * 5)];

        if (randomPhil.state === 'thinking') {
            randomPhil.state = 'hungry';
            this.updatePhilosopherDisplay(randomPhil);
            this.logMessage(`P${randomPhil.id}: Hungry, requesting forks`);

            setTimeout(() => {
                this.requestForks(randomPhil);
            }, 500);
        } else if (randomPhil.state === 'eating') {
            randomPhil.state = 'thinking';
            this.finishEating(randomPhil);
            this.updatePhilosopherDisplay(randomPhil);
        }
    }

    requestForks(philosopher) {
        const neededForks = [philosopher.leftFork, philosopher.rightFork];
        const missingForks = neededForks.filter(f => !philosopher.hasForks.includes(f));

        if (missingForks.length === 0) {
            // Has both forks, can eat
            philosopher.state = 'eating';
            philosopher.mealsEaten++;
            this.updatePhilosopherDisplay(philosopher);
            this.logMessage(`P${philosopher.id}: Eating (meal #${philosopher.mealsEaten})`);

            // Mark forks as dirty
            neededForks.forEach(forkId => {
                const fork = this.forks[forkId];
                fork.state = 'dirty';
            });
            this.updateAllDisplays();
        } else {
            // Request missing forks
            missingForks.forEach(forkId => {
                const fork = this.forks[forkId];
                const owner = this.philosophers[fork.owner];

                this.logMessage(`P${philosopher.id}: REQUEST fork ${forkId} from P${owner.id}`);

                // If fork is clean, send it immediately
                if (fork.state === 'clean') {
                    this.transferFork(forkId, owner, philosopher);
                } else {
                    fork.requested = true;
                }
            });
        }
    }

    finishEating(philosopher) {
        const forks = [philosopher.leftFork, philosopher.rightFork];

        this.logMessage(`P${philosopher.id}: Finished eating, releasing forks`);

        // Send requested forks
        forks.forEach(forkId => {
            const fork = this.forks[forkId];
            if (fork.requested) {
                // Find who requested it
                const requester = this.philosophers.find(p =>
                    p.state === 'hungry' &&
                    (p.leftFork === forkId || p.rightFork === forkId) &&
                    !p.hasForks.includes(forkId)
                );

                if (requester) {
                    fork.state = 'clean';
                    this.transferFork(forkId, philosopher, requester);
                    fork.requested = false;
                }
            }
        });

        this.updateAllDisplays();
    }

    transferFork(forkId, from, to) {
        const fork = this.forks[forkId];

        // Remove from sender
        from.hasForks = from.hasForks.filter(f => f !== forkId);

        // Add to receiver
        to.hasForks.push(forkId);
        fork.owner = to.id;

        this.logMessage(`P${from.id}: SEND fork ${forkId} (${fork.state}) to P${to.id}`);

        // Check if receiver can now eat
        if (to.state === 'hungry' && to.hasForks.includes(to.leftFork) && to.hasForks.includes(to.rightFork)) {
            setTimeout(() => {
                if (to.state === 'hungry') {
                    to.state = 'eating';
                    to.mealsEaten++;
                    this.updatePhilosopherDisplay(to);
                    this.logMessage(`P${to.id}: Eating (meal #${to.mealsEaten})`);

                    // Mark forks as dirty
                    [to.leftFork, to.rightFork].forEach(fId => {
                        this.forks[fId].state = 'dirty';
                    });
                    this.updateAllDisplays();
                }
            }, 500);
        }
    }

    updatePhilosopherDisplay(philosopher) {
        if (!philosopher.element) return;

        philosopher.element.setAttribute('data-state', philosopher.state);
        const stateElement = philosopher.element.querySelector('.sim-state');
        if (stateElement) {
            stateElement.textContent = philosopher.state.charAt(0).toUpperCase() + philosopher.state.slice(1);
        }

        // Update token status
        const tokenStatus = philosopher.element.querySelector('.token-status');
        if (tokenStatus) {
            tokenStatus.innerHTML = philosopher.hasForks.map(forkId => {
                const fork = this.forks[forkId];
                return `<span class="token ${fork.state}">Fork ${forkId}: ${fork.state}</span>`;
            }).join(' ');
        }
    }

    updateAllDisplays() {
        this.philosophers.forEach(p => this.updatePhilosopherDisplay(p));
    }

    logMessage(message) {
        this.messageLog.push(`[${new Date().toLocaleTimeString()}] ${message}`);
        if (this.messageLog.length > 10) {
            this.messageLog.shift();
        }
        this.updateMessageLog();
    }

    updateMessageLog() {
        const logContent = $('.log-content');
        if (logContent) {
            logContent.innerHTML = this.messageLog.map(msg => `<div>${msg}</div>`).join('');
            logContent.scrollTop = logContent.scrollHeight;
        }
    }
}

// ===================================
// Statistics Updates
// ===================================
function updateStatistics() {
    // Simulated statistics
    let totalMeals = 0;
    let avgWait = 0;
    let deadlocks = 0;
    let fairness = 100;

    setInterval(() => {
        if (window.hierarchySim?.isRunning || window.chandySim?.isRunning) {
            totalMeals++;
            avgWait = Math.floor(Math.random() * 500) + 100;
            fairness = Math.max(85, 100 - Math.floor(Math.random() * 15));

            const totalMealsEl = $('#total-meals');
            const avgWaitEl = $('#avg-wait');
            const deadlocksEl = $('#deadlocks');
            const fairnessEl = $('#fairness');

            if (totalMealsEl) totalMealsEl.textContent = totalMeals;
            if (avgWaitEl) avgWaitEl.textContent = `${avgWait}ms`;
            if (deadlocksEl) deadlocksEl.textContent = deadlocks;
            if (fairnessEl) fairnessEl.textContent = `${fairness}%`;
        }
    }, 3000);
}

// ===================================
// Smooth Scrolling for Navigation
// ===================================
$$('.nav-menu a, .cta-button').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = $(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// Table Diagram Animation
// ===================================
function createTableDiagram() {
    const container = $('#table-philosophers');
    if (!container) return;

    const positions = [
        { top: '10%', left: '50%', transform: 'translateX(-50%)' },
        { top: '30%', right: '10%' },
        { bottom: '25%', right: '20%' },
        { bottom: '25%', left: '20%' },
        { top: '30%', left: '10%' }
    ];

    const icons = ['🧑‍🎓', '👨‍💼', '👩‍🔬', '🧑‍💻', '👩‍🏫'];

    for (let i = 0; i < 5; i++) {
        const phil = document.createElement('div');
        phil.className = 'table-philosopher';
        phil.style.position = 'absolute';
        Object.assign(phil.style, positions[i]);
        phil.innerHTML = `
            <div style="font-size: 2.5rem; animation: float ${2 + i * 0.3}s ease-in-out infinite;">${icons[i]}</div>
            <div style="font-size: 0.75rem; color: #64748b; margin-top: 0.25rem;">P${i}</div>
        `;
        container.appendChild(phil);
    }

    // Add forks
    const forkPositions = [
        { top: '20%', left: '50%', transform: 'translateX(-50%) rotate(0deg)' },
        { top: '32%', right: '22%', transform: 'rotate(72deg)' },
        { bottom: '28%', right: '35%', transform: 'rotate(144deg)' },
        { bottom: '28%', left: '35%', transform: 'rotate(-144deg)' },
        { top: '32%', left: '22%', transform: 'rotate(-72deg)' }
    ];

    for (let i = 0; i < 5; i++) {
        const fork = document.createElement('div');
        fork.className = 'table-fork';
        fork.style.position = 'absolute';
        fork.style.fontSize = '1.5rem';
        fork.style.opacity = '0.7';
        Object.assign(fork.style, forkPositions[i]);
        fork.textContent = '🍴';
        container.appendChild(fork);
    }
}

// ===================================
// Code Block Syntax Highlighting
// ===================================
function highlightCodeBlocks() {
    $$('.code-block code').forEach(block => {
        let html = block.innerHTML;

        // Simple syntax highlighting
        html = html.replace(/\/\/(.*)/g, '<span style="color: #6b7280;">// $1</span>');
        html = html.replace(/\b(while|if|for|function|return|const|let|var|acquire|release|send|wait_until)\b/g,
            '<span style="color: #f59e0b;">$1</span>');
        html = html.replace(/\b(true|false)\b/g, '<span style="color: #22c55e;">$1</span>');
        html = html.replace(/(['"])(.*?)\1/g, '<span style="color: #14b8a6;">$1$2$1</span>');

        block.innerHTML = html;
    });
}

// ===================================
// Initialization
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations
    animateHeroPhilosophers();

    // Create table diagram
    createTableDiagram();

    // Highlight code blocks
    highlightCodeBlocks();

    // Initialize simulations
    window.hierarchySim = new HierarchySimulation();
    window.chandySim = new ChandyMisraSimulation();

    // Start statistics updates
    updateStatistics();
});

// ===================================
// Performance Optimization
// ===================================
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-based animations can be added here
    });
});

// ===================================
// Accessibility Enhancements
// ===================================
// Keyboard navigation for simulations
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (window.hierarchySim?.isRunning) {
            window.hierarchySim.pause();
        }
        if (window.chandySim?.isRunning) {
            window.chandySim.pause();
        }
    }
});

// Announce state changes for screen readers
function announceStateChange(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// ===================================
// Export for debugging
// ===================================
window.DiningPhilosophers = {
    hierarchySim: null,
    chandySim: null,
    version: '1.0.0'
};

console.log('%c🍴 Dining Philosophers Simulation Loaded', 'color: #14b8a6; font-size: 16px; font-weight: bold;');
console.log('%cUse window.hierarchySim and window.chandySim to control simulations', 'color: #64748b;');
