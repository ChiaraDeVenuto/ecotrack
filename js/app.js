/* ============================================
   EcoTrack - AI-Powered Carbon Footprint Logic
   ============================================ */

// Carbon emission factors (kg CO2 per unit)
const EMISSION_FACTORS = {
    car: 0.21,           // kg CO2 per km
    publicTransport: 0.089, // kg CO2 per km
    flight: 255,          // kg CO2 per flight (average short-haul)
    meatMeal: 6.6,        // kg CO2 per meal with meat
    dairyServing: 1.2,    // kg CO2 per dairy serving
    electricity: 0.5,     // kg CO2 per kWh (varies by region)
    heatingGas: 2.0,      // kg CO2 per unit
    heatingElectric: 0.5  // kg CO2 per unit
};

// AI Insight generator based on user patterns
class InsightEngine {
    constructor() {
        this.insights = [];
    }

    analyze(data) {
        this.insights = [];
        
        // Transport analysis
        if (data.carKm > 100) {
            this.insights.push({
                icon: '🚗',
                title: 'Consider carpooling or electric vehicles',
                description: `Your car usage generates about ${(data.carKm * EMISSION_FACTORS.car * 52 / 1000).toFixed(1)} tons CO2/year. Try carpooling with colleagues or switching to an EV to cut this by up to 60%.`,
                impact: 'high',
                savings: data.carKm * EMISSION_FACTORS.car * 52 * 0.6 / 1000
            });
        }

        if (data.publicTransport > 0 && data.publicTransport < data.carKm) {
            this.insights.push({
                icon: '🚌',
                title: 'Shift more trips to public transport',
                description: 'You already use public transport, which is great. Try shifting one more car trip per week to bus or train.',
                impact: 'medium',
                savings: (data.carKm * 0.1) * EMISSION_FACTORS.car * 52 / 1000
            });
        }

        if (data.flights > 2) {
            this.insights.push({
                icon: '✈️',
                title: 'Offset your flight emissions',
                description: `Your ${data.flights} flights generate about ${(data.flights * EMISSION_FACTORS.flight / 1000).toFixed(1)} tons CO2. Consider carbon offset programs or train alternatives for shorter distances.`,
                impact: 'high',
                savings: data.flights * EMISSION_FACTORS.flight * 0.3 / 1000
            });
        }

        // Food analysis
        if (data.meatMeals > 7) {
            this.insights.push({
                icon: '🥗',
                title: 'Try Meatless Mondays',
                description: `Eating meat ${data.meatMeals} times a week has a big footprint. Reducing by just 2 meals per week saves ${(2 * EMISSION_FACTORS.meatMeal * 52 / 1000).toFixed(1)} tons CO2/year.`,
                impact: 'high',
                savings: 2 * EMISSION_FACTORS.meatMeal * 52 / 1000
            });
        }

        if (data.localFood < 50) {
            this.insights.push({
                icon: '🥬',
                title: 'Buy more local and seasonal produce',
                description: 'Local food travels less and usually has a lower carbon footprint. Try shopping at farmers markets or choosing seasonal options.',
                impact: 'medium',
                savings: 0.3
            });
        }

        // Energy analysis
        if (data.electricity > 300) {
            this.insights.push({
                icon: '💡',
                title: 'Reduce electricity consumption',
                description: 'Switch to LED bulbs, unplug devices when not in use, and consider energy-efficient appliances. These small changes can reduce your bill and footprint.',
                impact: 'medium',
                savings: data.electricity * 0.15 * 12 / 1000
            });
        }

        if (data.renewableEnergy < 50) {
            this.insights.push({
                icon: '☀️',
                title: 'Switch to renewable energy',
                description: 'Many utilities offer green energy plans. Switching to 100% renewable electricity can cut your home energy footprint dramatically.',
                impact: 'high',
                savings: data.electricity * 12 * 0.4 / 1000
            });
        }

        if (data.heating === 'gas') {
            this.insights.push({
                icon: '🔥',
                title: 'Consider a heat pump',
                description: 'Gas heating is a major emissions source. Heat pumps are 3-4x more efficient and can run on renewable electricity.',
                impact: 'high',
                savings: 1.2
            });
        }

        // Add general tips
        this.insights.push({
            icon: '🌳',
            title: 'Support reforestation',
            description: 'One tree absorbs about 22 kg of CO2 per year. Planting trees or supporting reforestation programs helps offset emissions you cannot eliminate.',
            impact: 'low',
            savings: 0
        });

        // Sort by impact
        this.insights.sort((a, b) => {
            const impactOrder = { high: 3, medium: 2, low: 1 };
            return impactOrder[b.impact] - impactOrder[a.impact];
        });

        return this.insights;
    }
}

// Carbon footprint calculator
class CarbonCalculator {
    constructor() {
        this.insightEngine = new InsightEngine();
    }

    calculate(data) {
        // Transport emissions (annual)
        const carEmissions = data.carKm * EMISSION_FACTORS.car * 52;
        const publicTransportEmissions = data.publicTransport * EMISSION_FACTORS.publicTransport * 52;
        const flightEmissions = data.flights * EMISSION_FACTORS.flight;
        const transportTotal = (carEmissions + publicTransportEmissions + flightEmissions) / 1000;

        // Food emissions (annual)
        const meatEmissions = data.meatMeals * EMISSION_FACTORS.meatMeal * 52;
        const dairyEmissions = data.dairyProducts * EMISSION_FACTORS.dairyServing * 52;
        const foodTotal = (meatEmissions + dairyEmissions) / 1000;

        // Energy emissions (annual)
        const electricityEmissions = data.electricity * EMISSION_FACTORS.electricity * 12;
        const heatingUnit = data.heating === 'gas' ? EMISSION_FACTORS.heatingGas : EMISSION_FACTORS.heatingElectric;
        const heatingEmissions = heatingUnit * 2000; // estimate 2000 units/year
        const energyTotal = (electricityEmissions + heatingEmissions) / 1000;

        const totalFootprint = transportTotal + foodTotal + energyTotal;

        return {
            total: totalFootprint,
            breakdown: {
                transport: transportTotal,
                food: foodTotal,
                energy: energyTotal
            },
            insights: this.insightEngine.analyze(data)
        };
    }
}

// UI Controller
class UIController {
    constructor() {
        this.calculator = new CarbonCalculator();
        this.chart = null;
        this.trendChart = null;
        this.history = this.loadHistory();
        
        this.initEventListeners();
        this.initTheme();
        this.updateDashboard();
    }

    initEventListeners() {
        // Calculate button
        document.getElementById('calculateBtn').addEventListener('click', () => {
            this.handleCalculation();
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }

    initTheme() {
        const savedTheme = localStorage.getItem('ecotrack-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('ecotrack-theme', next);
    }

    handleCalculation() {
        const data = {
            carKm: parseFloat(document.getElementById('carKm').value) || 0,
            publicTransport: parseFloat(document.getElementById('publicTransport').value) || 0,
            flights: parseFloat(document.getElementById('flights').value) || 0,
            meatMeals: parseFloat(document.getElementById('meatMeals').value) || 0,
            dairyProducts: parseFloat(document.getElementById('dairyProducts').value) || 0,
            localFood: parseFloat(document.getElementById('localFood').value) || 50,
            electricity: parseFloat(document.getElementById('electricity').value) || 0,
            heating: document.getElementById('heating').value,
            renewableEnergy: parseFloat(document.getElementById('renewableEnergy').value) || 0
        };

        const result = this.calculator.calculate(data);
        
        // Save to history
        this.history.push({
            date: new Date().toISOString(),
            footprint: result.total,
            breakdown: result.breakdown
        });
        this.saveHistory();

        // Update UI
        this.showResults(result);
        this.showInsights(result.insights);
        this.updateDashboard();
        this.updateAchievements(result.total);
    }

    showResults(result) {
        const resultsSection = document.getElementById('results');
        resultsSection.style.display = 'block';
        
        // Animate the number
        const footprintEl = document.getElementById('totalFootprint');
        this.animateNumber(footprintEl, result.total);

        // Comparison text
        const avgFootprint = 4.2; // global average
        const comparisonEl = document.getElementById('comparison');
        if (result.total < avgFootprint) {
            const percentBelow = ((avgFootprint - result.total) / avgFootprint * 100).toFixed(0);
            comparisonEl.innerHTML = `<span style="color: var(--primary)">Great!</span> You're ${percentBelow}% below the global average.`;
        } else {
            const percentAbove = ((result.total - avgFootprint) / avgFootprint * 100).toFixed(0);
            comparisonEl.innerHTML = `<span style="color: var(--accent)">You're ${percentAbove}% above the global average.</span> Check the insights below for reduction tips.`;
        }

        // Update breakdown chart
        this.updateBreakdownChart(result.breakdown);

        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    animateNumber(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = current.toFixed(1);
        }, 30);
    }

    updateBreakdownChart(breakdown) {
        const ctx = document.getElementById('breakdownChart').getContext('2d');
        
        if (this.chart) {
            this.chart.destroy();
        }

        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Transport', 'Food', 'Home Energy'],
                datasets: [{
                    data: [breakdown.transport, breakdown.food, breakdown.energy],
                    backgroundColor: ['#3498db', '#2ecc71', '#e67e22'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    showInsights(insights) {
        const container = document.getElementById('insightsContainer');
        container.innerHTML = '';

        insights.forEach(insight => {
            const card = document.createElement('div');
            card.className = `insight-card ${insight.impact === 'high' ? 'high-impact' : ''}`;
            card.innerHTML = `
                <div class="insight-icon">${insight.icon}</div>
                <h4>${insight.title}</h4>
                <p>${insight.description}</p>
                ${insight.savings > 0 ? `<p style="margin-top: 10px; color: var(--primary); font-weight: 500;">Potential savings: ${insight.savings.toFixed(1)} tons CO2/year</p>` : ''}
            `;
            container.appendChild(card);
        });
    }

    loadHistory() {
        const saved = localStorage.getItem('ecotrack-history');
        return saved ? JSON.parse(saved) : [];
    }

    saveHistory() {
        localStorage.setItem('ecotrack-history', JSON.stringify(this.history));
    }

    updateDashboard() {
        this.updateTrendChart();
    }

    updateTrendChart() {
        const ctx = document.getElementById('trendChart').getContext('2d');
        
        if (this.trendChart) {
            this.trendChart.destroy();
        }

        // Get last 6 entries
        const recent = this.history.slice(-6);
        
        if (recent.length === 0) {
            // Show placeholder
            this.trendChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['No data yet'],
                    datasets: [{
                        label: 'CO2 (tons)',
                        data: [0],
                        borderColor: '#2ecc71',
                        tension: 0.4,
                        fill: true,
                        backgroundColor: 'rgba(46, 204, 113, 0.1)'
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { beginAtZero: true }
                    }
                }
            });
            return;
        }

        const labels = recent.map((entry, i) => `Entry ${i + 1}`);
        const data = recent.map(entry => entry.footprint);

        this.trendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'CO2 (tons)',
                    data: data,
                    borderColor: '#2ecc71',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(46, 204, 113, 0.1)',
                    pointBackgroundColor: '#2ecc71'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    updateAchievements(footprint) {
        const achievements = document.querySelectorAll('.achievement');
        
        // First calculation
        if (this.history.length >= 1) {
            achievements[0].classList.remove('locked');
            achievements[0].classList.add('unlocked');
        }

        // Below average (4.2 tons)
        if (footprint < 4.2) {
            achievements[1].classList.remove('locked');
            achievements[1].classList.add('unlocked');
        }

        // 30% reduction (check if latest is 30% below first)
        if (this.history.length >= 2) {
            const first = this.history[0].footprint;
            const latest = this.history[this.history.length - 1].footprint;
            if ((first - latest) / first >= 0.3) {
                achievements[2].classList.remove('locked');
                achievements[2].classList.add('unlocked');
            }
        }

        // Eco champion (below 2 tons)
        if (footprint < 2) {
            achievements[3].classList.remove('locked');
            achievements[3].classList.add('unlocked');
        }
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    new UIController();
});
