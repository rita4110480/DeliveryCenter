const countdown = document.querySelector('.js-countdown');

export function startDispatchCountdown(duration) {
  const endTime = Date.now() + duration;

  return new Promise(resolve => {
    const intervalid = setInterval(() => {
      const timeLeft = endTime - Date.now();

      const seconds = Math.ceil(timeLeft / 1000);

      countdown.textContent = `До завершення доставки: ${seconds}  сек.`;
      
      if (seconds <= 0) {
        clearInterval(intervalid);
        countdown.textContent = 'Доставку завершено';
        resolve();
      }

    }, 1000);

  });
}


  // Обчисліть endTime і поверніть новий Promise.
  // Усередині промісу запустіть setInterval().
  // Обчислюйте timeLeft і seconds та показуйте залишок часу.
  // Після завершення зупиніть інтервал і викличте resolve().
// Для перевірки функції тимчасово приберіть коментар:
// startDispatchCountdown(10000);
