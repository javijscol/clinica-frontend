import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AppointmentsChart({ centers, allAppointments }) {
  const labels = centers.map((c) => c.name);
  const counts = centers.map(
    (c) => allAppointments.filter((appt) => appt.center === c.name).length
  );

  const data = {
    labels,
    datasets: [
      {
        label: 'Citas activas por centro',
        data: counts,
        backgroundColor: ['#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc'],
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Distribución global de citas activas (GET /dates)',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  if (centers.length === 0) return null;

  return (
    <div style={{ height: '240px', width: '100%' }}>
      <Bar data={data} options={options} />
    </div>
  );
}