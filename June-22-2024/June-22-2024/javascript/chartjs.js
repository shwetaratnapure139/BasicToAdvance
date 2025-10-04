//   Setup File

const DATA_COUNT = 5;
const NUMBER_CFG = {count: DATA_COUNT, min: 0, max: 100};

const data = {
  labels: ['Red', 'Orange', 'Yellow', 'Green', 'Blue'],
  datasets: [
    {
      label: 'Mt first chart',
      data: [25, 100, 34, 82, 67],
      backgroundColor: ['#402E7A','#E0A75E','#4C3BCF','#973131','#3DC2EC'],
      borderWidth:2
    }
  ]
};

// Config File
const config = {
    type: 'pie',
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Chart.js Pie Chart'
        }
      }
    },
  };

// Fetching on canvas

const chart1 = new Chart(document.querySelector('#myChart'),config)