import React from 'react';
import { Link } from 'react-router-dom';
import '../css/ConsultCard.css'; // Asegúrate que la ruta sea correcta

function ConsultCard({ paciente }) {

    const getTimeRemaining = (dateStr, timeStr) => {
        if (!dateStr || !timeStr) return "Fecha pendiente";

        // Convertir "10/11/2025" a partes numéricas
        const [day, month, year] = dateStr.split('/').map(num => parseInt(num, 10));
        
        // Configurar la fecha base
        const consultDate = new Date(year, month - 1, day); // Mes empieza en 0 en JS

        // Parsear hora "10:00 AM" o "02:30 PM"
        const [time, modifier] = timeStr.split(' ');
        let [hours, minutes] = time.split(':');

        if (hours === '12') {
            hours = '00';
        }
        if (modifier === 'PM') {
            hours = parseInt(hours, 10) + 12;
        }

        consultDate.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0);

        const now = new Date();
        const diffMs = consultDate - now; 

        if (diffMs < 0) return "Consulta Finalizada";

        // Convertir a horas y minutos
        const diffHrs = Math.floor((diffMs % 86400000) / 3600000); // horas
        const diffMins = Math.round(((diffMs % 86400000) % 3600000) / 60000); // minutos
        const diffDays = Math.floor(diffMs / 86400000); // días

        if (diffDays > 0) return `Faltan ${diffDays} días`;
        if (diffHrs > 0) return `Faltan ${diffHrs} hrs y ${diffMins} min`;
        return `Faltan ${diffMins} min`;
    };

    const renderDescription = () => {
        if (Array.isArray(paciente.motive)) { 
            return (
                <ul className="motive-list">
                    {paciente.motive.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            );
        }
        return <div className="description">{paciente.motive}</div>;
    };

    const timeString = getTimeRemaining(paciente.date, paciente.hour);

    const isUrgent = timeString.includes("min") && !timeString.includes("días");

    return (
        <div className="consult-card">
            <div className="card-header">
                <div>
                    <h4>{paciente.patient_name}</h4>
                    {/* Mostramos el tiempo restante calculado */}
                    <h5 style={{ color: isUrgent ? '#d9534f' : '#666' }}>
                        ⏱ {timeString}
                    </h5>
                </div>
                <div>
                    <Link to="/historial">Visualizar Historial Médico</Link>
                </div>
            </div>

            <div className="card-body">
                <p><strong>Fecha: </strong>{paciente.date}</p>
                <p><strong>Hora: </strong>{paciente.hour}</p>
                <p><strong>Ubicación: </strong>{paciente.ubi}</p>
                
                <div className="info-block">
                    <strong>Motivo: </strong>
                    {renderDescription()}
                </div>
                
                <p><strong>Diagnóstico: </strong>{paciente.diagnostic}</p>
                <p><strong>Estudios: </strong>{paciente.medical_studies}</p>
                <p><strong>Seguimiento: </strong>{paciente.followup}</p>
            </div>
            
        </div>
    );
}

export default ConsultCard;