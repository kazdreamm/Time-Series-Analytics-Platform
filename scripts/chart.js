document.getElementById('data-form').addEventListener('submit', async (event) => {
  event.preventDefault();

  const field = document.getElementById('field').value;
  const startDate = document.getElementById('startDate').value;
  const endDate = document.getElementById('endDate').value;

  const response = await fetch(`/api/measurements?field=${field}&start_date=${startDate}&end_date=${endDate}`);
  const data = await response.json();

  const labels = data.map(item => item.timestamp);
  const values = data.map(item => item[field]);

  const ctx = document.getElementById('chart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: field,
        data: values,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }]
    }
  });
});
