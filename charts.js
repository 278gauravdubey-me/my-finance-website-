<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<canvas id="myChart"></canvas>
const ctx = document.getElementById("myChart");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar"],
    datasets: [{
      label: "Portfolio Growth",
      data: [10000, 12000, 15000],
      borderWidth: 2
    }]
  }
});
const ctx = document.getElementById("growthChart");

if (ctx) {
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
      datasets: [{
        label: "Investment Growth (₹)",
        data: [10000, 25000, 45000, 70000, 100000],
        borderWidth: 2,
        fill: false
      }]
    }
  });
}