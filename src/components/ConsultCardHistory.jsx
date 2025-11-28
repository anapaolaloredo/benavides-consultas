import React from 'react';
import { Link } from 'react-router-dom'; 
import '../css/ConsultCard.css';

function ConsultCardHistory({ paciente }) {
    
    const renderMotive = () => {
        if (Array.isArray(paciente.motive)) {
            return (
                <ul className="motive-list">
                    {paciente.motive.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            );
        }
        return <span className="text-normal">{paciente.motive}</span>;
    };

    return (
        <div className="consult-card">
            {/* --- ENCABEZADO: Nombre y Enlace Historial --- */}
            <div className="card-header">
                <h4 className="patient-name">{paciente.patient_name}</h4>
                <div className="header-actions">
                    <span className="status-label">Paciente de Seguimiento</span>
                    <Link to="/historial" className="history-link">Visualizar Historial Médico</Link>
                </div>
            </div>

            {/* --- CUERPO: Información Detallada --- */}
            <div className="card-body">
                <p className="info-row">
                    <strong>Fecha Consulta: </strong> {paciente.date}
                </p>
                <p className="info-row">
                    <strong>Hora: </strong> {paciente.hour}
                </p>
                <p className="info-row">
                    <strong>Ubicación: </strong> {paciente.ubi}
                </p>
                
                <div className="info-block">
                    <strong>Motivo: </strong>
                    {renderMotive()}
                </div>

                <p className="info-row">
                    <strong>Diagnóstico: </strong> {paciente.diagnostic}
                </p>
                
                <p className="info-row">
                    <strong>Estudios Solicitados: </strong>
                    <span className="text-normal">{paciente.medical_studies}</span>
                </p>
                
                <p className="info-row">
                    <strong>Seguimiento: </strong> {paciente.followup}
                </p>
            </div>

            <div className="card-footer">
                <button className="btn-receta">Visualizar Receta</button>
            </div>
        </div>
    );
}

export default ConsultCardHistory;