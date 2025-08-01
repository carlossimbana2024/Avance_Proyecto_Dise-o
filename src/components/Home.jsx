import { useState, useEffect } from 'react';
import { auth } from '../firebase';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [userEmail, setUserEmail] = useState('Usuario');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserEmail(user.email || 'Usuario');
      }
    });
    return unsubscribe;
  }, []);

  const schedules = {
    '2025-08-01': ['08:00 - 09:00', '10:00 - 11:00', '14:00 - 15:00'],
    '2025-08-02': ['09:00 - 10:00', '12:00 - 13:00', '16:00 - 17:00'],
    '2025-08-03': ['07:00 - 08:00', '11:00 - 12:00', '15:00 - 16:00']
  };

  useEffect(() => {
    const formattedDate = selectedDate.toISOString().split('T')[0];
    setAvailableSlots(schedules[formattedDate] || []);
  }, [selectedDate]);

  const userStats = {
    age: 30,
    weight: '75 kg',
    height: '1.75 m',
    workoutsCompleted: 50,
    avgWorkoutTime: '45 min'
  };

  const chartData = {
    labels: ['Edad', 'Peso', 'Altura', 'Entren.', 'Tiempo'],
    datasets: [
      {
        label: 'Estadísticas',
        data: [userStats.age, 75, 1.75, userStats.workoutsCompleted, 45],
        backgroundColor: '#8f5f3f',
        borderColor: '#e6b77d',
        borderWidth: 2,
        barThickness: 20,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: '#ffffff', font: { size: 14 } } },
      title: { display: true, text: 'Estadísticas', color: '#e6b77d', font: { size: 18 } },
    },
    scales: {
      y: { beginAtZero: true, ticks: { color: '#ffffff', font: { size: 12 } } },
      x: { ticks: { color: '#ffffff', font: { size: 12 } } },
    },
  };

  return (
    <div className="home-container">
      <h1 className="welcome-text">Bienvenido, <span className="user-name">{userEmail}</span></h1>

      <div className="main-content">
        <div className="column stats-section">
          <h2 className="section-title">Estadísticas del Usuario</h2>
          <div className="stats-wrapper">
            <div className="stats-list">
              <p>Edad: <span>{userStats.age} años</span></p>
              <p>Peso: <span>{userStats.weight}</span></p>
              <p>Altura: <span>{userStats.height}</span></p>
              <p>Entrenamientos: <span>{userStats.workoutsCompleted}</span></p>
              <p>Tiempo Promedio: <span>{userStats.avgWorkoutTime}</span></p>
            </div>
            <div className="chart-wrapper">
              <div className="chart-container">
                <Bar data={chartData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>

        <div className="column calendar-section">
          <h2 className="section-title">Calendario</h2>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="custom-calendar"
            tileClassName="calendar-tile"
          />
        </div>

        <div className="column slots-section">
          <h2 className="section-title">Cupos Disponibles</h2>
          <input
            type="date"
            value={selectedDate.toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            min="2025-08-01"
            max="2025-08-03"
          />
          <ul className="slots-list">
            {availableSlots.length > 0 ? (
              availableSlots.map((slot, index) => (
                <li key={index}>
                  <span>{slot}</span>
                  <button onClick={() => alert(`Cupo reservado para ${slot}`)}>Reservar</button>
                </li>
              ))
            ) : (
              <li>No hay horarios disponibles</li>
            )}
          </ul>
        </div>
      </div>

      <div className="facilities-section">
        <h2 className="section-title">Contamos con:</h2>
        <div className="facilities-images">
          <div className="facility-item">
            <img src="/public/imagenes/equipo-nivel.webp" alt="Equipamiento de primer nivel" />
            <p>Equipamiento de primer nivel</p>
          </div>
          <div className="facility-item">
            <img src="/public/imagenes/sala-clases.webp" alt="Sala de Clases Grupales" />
            <p>Sala de Clases Grupales</p>
          </div>
          <div className="facility-item">
            <img src="/public/imagenes/peso2.avif" alt="Peso Integrado" />
            <p>Peso Integrado</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2025 Polygym</p>
        <p>Contacto: info@polygym.com | +1-123-456-7890</p>
        <p>Horario: Lunes-Viernes, 8:00 AM - 6:00 PM</p>
      </footer>
    </div>
  );
}

export default Home;