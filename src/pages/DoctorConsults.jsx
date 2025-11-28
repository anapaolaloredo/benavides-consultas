import { useState } from "react";
import ConsultCardHistory from "../components/ConsultCardHistory";
import ConsultCard from "../components/ConsultCard";
import '../css/DoctorConsults.css';
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { StaticDatePicker } from "@mui/x-date-pickers"; 
import dayjs from "dayjs";


function DoctorConsults() {
    const [activeTab, setActiveTab] = useState('proximas');
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);


    const [newDate, setNewDate] = useState(dayjs());
    const [newHour, setNewHour] = useState("");
    const [newPatient, setNewPatient] = useState("");
    const [newMotive, setNewMotive] = useState("");


    const setNewConsult = () => {
        const newConsult = {
            patient_name: newPatient,
            date: newDate.format("DD/MM/YYYY"),
            hour: newHour,
            ubi: "Benavides Valle Alto", 
            motive: [newMotive]
        };

        setProxConsult([...proxConsult, newConsult]);
        handleClose(); 
    };

    const PatientsRegistered = [ 
        {
            id: 1,
            patient_name: "Ana Paola Loredo"
        },
        {
            id: 2,
            patient_name: "Carlos Ruiz"
        },
        {
            id: 3,
            patient_name: "Roberto Gomez"
        },
        {
            id: 4,
            patient_name: "Galia Sejudo"
        }
    ]

    const [proxConsult, setProxConsult] = useState([
        {
            patient_name: "Ana Paola Loredo",
            date: "10/12/2025",
            hour: "10:00 AM",
            ubi: "Benavides Valle Alto",
            motive: ["Revisión general", "Dolor de cabeza leve"],
        },
        {
            patient_name: "Carlos Ruiz",
            date: "15/12/2025",
            hour: "04:00 PM",
            ubi: "Benavides Centro",
            motive: ["Entrega de resultados"],
        }
    ]);

    const previousConsult = [
        {
            patient_name: "Ana Paola Loredo",
            date: "10/10/2025",
            hour: "09:00 AM",
            ubi: "Benavides Valle Alto",
            motive: ["Cuerpo cortado", "Gripe"],
            diagnostic: "Influenza",
            medical_studies: "- X-Ray Pulmones",
            followup: "SI"
        },
        {
            patient_name: "Roberto Gomez",
            date: "01/09/2025",
            hour: "11:30 AM",
            ubi: "Benavides Sur",
            motive: ["Alergia estacional"],
            diagnostic: "Rinitis Alérgica",
            medical_studies: "N/A",
            followup: "NO"
        }
    ];

    const consultView = activeTab === 'proximas' ? proxConsult :  previousConsult;


    return (
        <div className="page-container">
            <div className="header-row">
                <h1 className="page-title">Consultas</h1>

                <div className="header-actions">
                    <button className="btn-agendar" onClick={handleOpen}>Agendar Nueva Consulta</button>



                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box className="box">
                        <h2 className="modal-title">Nueva Consulta</h2>

                        <div className="modal-body">
                            
                            <div className="modal-row top-section">
                                <div className="date-picker-container">
                                    <StaticDatePicker 
                                    value={newDate}     
                                    onChange={(value) => setNewDate(value)}
                                    />
                                </div>

                                <div className="available-hours">
                                    <button 
                                    className={`hour-btn ${newHour === "9:00 AM" ? "active" : ""}`} 
                                    onClick={() => setNewHour("9:00 AM")}
                                    >
                                    9:00 AM
                                    </button>

                                    <button 
                                    className={`hour-btn ${newHour === "3:00 PM" ? "active" : ""}`} 
                                    onClick={() => setNewHour("3:00 PM")}
                                    >
                                    3:00 PM
                                    </button>
                                </div>
                            </div>

                            <div className="modal-row form-section">
                                
                                <div className="form-column">
                                    <h4>Paciente</h4>
                                    
                                    <div className="input-group">
                                        <label>Nombre Paciente</label>
                                        <input type="text" className="modal-input" value={newPatient} onChange={(e) => setNewPatient(e.target.value)} required/>
                                    </div>

                                    <div className="input-group checkbox-group">
                                        <label>¿Ya es paciente de Benavides?</label>
                                        <div>
                                            <input type="checkbox" id="si" name="paciente" defaultChecked /> 
                                            <label htmlFor="si">Si</label>
                                            <input type="checkbox" id="no" name="paciente"/> 
                                            <label htmlFor="no">No</label>
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label>Buscar Usuario</label>
                                        <div className="search-input-wrapper">
                                            <input type="text" className="modal-input" placeholder="Buscar..." />
                                            <span>🔍</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-column column-right">
                                    <h4>Motivo</h4>
                                    <div className="input-group">
                                        <label>Motivo consulta</label>
                                        <input type="text" 
                                            className="modal-input"
                                            value={newMotive}
                                            onChange={(e) => setNewMotive(e.target.value)}
                                        required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button className="btn-confirmar" onClick={setNewConsult}>
                            Confirmar
                        </button>

                    </Box>
                </Modal>

                    <div className="search-wrapper">
                        <input type="text" placeholder="Buscador" className="search-input" />
                        <span className="search-icon">🔍</span>
                    </div>
                </div>
            </div>

            <div className="tabs-row">
                <button
                    className={`tab-btn ${activeTab === 'proximas' ? 'active' : ''}`}
                    onClick={() => setActiveTab('proximas')}
                >
                    Consultas Próximas
                </button>

                <button
                    className={`tab-btn ${activeTab === 'anteriores' ? 'active' : ''}`}
                    onClick={() => setActiveTab('anteriores')}
                >
                    Consultas Anteriores
                </button>
            </div>

            <hr className="divider" />

            <div className="consults-grid">
                {activeTab === 'proximas'
                    ? consultView.map((paciente, index) => (
                        <ConsultCard key={index} paciente={paciente} />
                    ))
                    : consultView.map((paciente, index) => (
                        <ConsultCardHistory key={index} paciente={paciente} />
                    ))
                }
            </div>

        </div>
    );
}

export default DoctorConsults;
