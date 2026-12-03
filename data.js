
class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.timer = document.querySelector(selector);
    this.targetDate = new Date(targetDate).getTime();

    if (!this.timer) {
      throw new Error(`Element ${selector} not found`);
    }

    this.refs = {
      days: this.timer.querySelector('[data-value="days"]'),
      hours: this.timer.querySelector('[data-value="hours"]'),
      mins: this.timer.querySelector('[data-value="mins"]'),
      secs: this.timer.querySelector('[data-value="secs"]'),
    };

    this.start();
  }

  start() {
    this.updateTimer();

    this.intervalId = setInterval(() => {
      this.updateTimer();
    }, 1000);
  }

  updateTimer() {
    const currentTime = Date.now();
    const time = this.targetDate - currentTime;

    if (time <= 0) {
      this.stop();

      Object.values(this.refs).forEach(element => {
        element.textContent = '00';
      });

      return;
    }

    const days = Math.floor(
      time / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (time % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );

    const mins = Math.floor(
      (time % (1000 * 60 * 60)) /
      (1000 * 60)
    );

    const secs = Math.floor(
      (time % (1000 * 60)) / 1000
    );

    this.refs.days.textContent = String(days).padStart(2, '0');
    this.refs.hours.textContent = String(hours).padStart(2, '0');
    this.refs.mins.textContent = String(mins).padStart(2, '0');
    this.refs.secs.textContent = String(secs).padStart(2, '0');
  }

  stop() {
    clearInterval(this.intervalId);
  }
}
