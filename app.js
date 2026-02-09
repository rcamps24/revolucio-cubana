class GameEngine {
    constructor(data) {
        this.data = data;
        this.currentStats = { ...data.initialStats };
        this.currentEventIndex = 0;

        // DOM Elements
        this.els = {
            date: document.getElementById('date-display'),
            supportBar: document.getElementById('stat-support'),
            economyBar: document.getElementById('stat-economy'),
            usaBar: document.getElementById('stat-usa'),
            ussrBar: document.getElementById('stat-ussr'),
            valSupport: document.getElementById('val-support'),
            valEconomy: document.getElementById('val-economy'),
            valUsa: document.getElementById('val-usa'),
            valUssr: document.getElementById('val-ussr'),
            eventTitle: document.getElementById('event-title'),
            eventDesc: document.getElementById('event-description'),
            eventImage: document.getElementById('event-image'),
            choicesContainer: document.getElementById('choices-container'),
            modal: document.getElementById('feedback-modal'),
            feedbackTitle: document.getElementById('feedback-title'),
            feedbackText: document.getElementById('feedback-text'),
            nextBtn: document.getElementById('next-turn-btn')
        };

        this.init();
    }

    init() {
        this.updateStatsUI();
        this.loadEvent(this.currentEventIndex);

        this.els.nextBtn.addEventListener('click', () => {
            this.els.modal.classList.remove('visible');
            this.els.modal.classList.add('hidden');
            this.nextEvent();
        });
    }

    updateStatsUI() {
        this.updateStat('support', this.currentStats.support);
        this.updateStat('economy', this.currentStats.economy);
        this.updateStat('usa', this.currentStats.usaRelation);
        this.updateStat('ussr', this.currentStats.ussrRelation);
    }

    updateStat(key, value) {
        // Clamp value between 0 and 100
        const clamped = Math.min(100, Math.max(0, value));

        // Update Bar
        const bar = this.els[`${key}Bar`];
        bar.style.width = `${clamped}%`;

        // Update Color based on value
        if (clamped < 30) {
            bar.style.backgroundColor = '#8b0000'; // Critical
        } else if (clamped < 60) {
            bar.style.backgroundColor = '#ffd700'; // Warning
        } else {
            bar.style.backgroundColor = '#4a6d48'; // Good
        }

        // Update Text
        this.els[`val${key.charAt(0).toUpperCase() + key.slice(1)}`].textContent = `${clamped}%`;
    }

    showFinalScore() {
        // Clamp values logic for display
        const getVal = (key) => Math.min(100, Math.max(0, this.currentStats[key]));

        document.getElementById('fs-support').textContent = `${getVal('support')}%`;
        document.getElementById('fs-economy').textContent = `${getVal('economy')}%`;
        document.getElementById('fs-usa').textContent = `${getVal('usaRelation')}%`;
        document.getElementById('fs-ussr').textContent = `${getVal('ussrRelation')}%`;

        // Generate Verdict
        const verdictEl = document.getElementById('final-verdict');
        let verdict = "";

        if (getVal('support') < 30) {
            verdict = "La Revolució ha fracassat. El poble t'ha girat l'esquena.";
        } else if (getVal('economy') < 20) {
            verdict = "La sobirania política s'ha aconseguit a preu de la ruïna econòmica.";
        } else if (getVal('usaRelation') < 10 && getVal('ussrRelation') > 80) {
            verdict = "Cuba és un fidel satèl·lit soviètic al Carib.";
        } else {
            verdict = "Has navegat un camí difícil, sobrevivint contra tot pronòstic.";
        }

        verdictEl.textContent = verdict;

        const scoreModal = document.getElementById('score-modal');
        scoreModal.classList.remove('hidden');
        void scoreModal.offsetWidth;
        scoreModal.classList.add('visible');
    }

    loadEvent(index) {
        if (index >= this.data.events.length) return;

        const event = this.data.events[index];

        if (event.isEnd) {
            // New End Logic
            this.showFinalScore();
            return;
        }

        // Update Date
        this.els.date.textContent = event.date;

        // Update Narrative
        this.els.eventTitle.textContent = event.title;
        this.els.eventDesc.textContent = event.description;

        // Update Image
        if (event.image) {
            this.els.eventImage.style.backgroundImage = `url('${event.image}')`;
            this.els.eventImage.style.display = 'block';
        } else {
            this.els.eventImage.style.display = 'none';
        }

        // Generate Choices
        this.els.choicesContainer.innerHTML = '';

        event.choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = choice.text;
            btn.addEventListener('click', () => this.makeChoice(choice));
            this.els.choicesContainer.appendChild(btn);
        });
    }

    makeChoice(choice) {
        // Apply effects
        for (const [key, value] of Object.entries(choice.effects)) {
            if (this.currentStats[key] !== undefined) {
                this.currentStats[key] += value;
            } else if (key === 'usaRelation') {
                this.currentStats.usaRelation += value;
            } else if (key === 'ussrRelation') {
                this.currentStats.ussrRelation += value;
            }
        }

        this.updateStatsUI();

        // Show Feedback
        this.els.feedbackTitle.textContent = "Resultat";
        this.els.feedbackText.textContent = choice.consequenceText;
        this.els.modal.classList.remove('hidden');
        // Force reflow
        void this.els.modal.offsetWidth;
        this.els.modal.classList.add('visible');
    }

    nextEvent() {
        this.currentEventIndex++;
        if (this.currentEventIndex < this.data.events.length) {
            this.loadEvent(this.currentEventIndex);
        } else {
            this.showFinalScore();
        }
    }
}

// Start Game
document.addEventListener('DOMContentLoaded', () => {
    const game = new GameEngine(GAME_DATA);
});
