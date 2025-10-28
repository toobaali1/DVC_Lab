async function loadData() {
  const res = await fetch('./data/data.json');
  const data = await res.json();

  const tbody = document.querySelector('#dataTable tbody');
  tbody.innerHTML = '';
  data.forEach(row => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${row.month}</td><td>${row.units}</td>`;
    tbody.appendChild(tr);
  });

  // Chart
  const ctx = document.getElementById('salesChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.month),
      datasets: [{ label: 'Units Sold', data: data.map(d => d.units) }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

loadData();
