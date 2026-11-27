import { useEffect, useRef, useState } from 'react';
import { FaCaretDown, FaCaretUp } from 'react-icons/fa';
import { FaDownload } from 'react-icons/fa6';
import Chart from 'chart.js/auto';
import Respiratory from '../assets/images/respiratory rate.svg';
import Temperature from '../assets/images/temperature.svg';
import HeartBPM from '../assets/images/HeartBPM.svg';
import BirthIcon from '../assets/images/BirthIcon.svg';
import FemaleIcon from '../assets/images/FemaleIcon.svg';
import MaleIcon from '../assets/images/MaleIcon.svg';
import PhoneIcon from '../assets/images/PhoneIcon.svg';
import InsuranceIcon from '../assets/images/InsuranceIcon.svg';

const EMPTY_DIAGNOSIS_HISTORY = [];

const formatDate = (date) => {
    if (!date) return 'Not provided';

    const parsedDate = new Date(`${date}T00:00:00`);
    return Number.isNaN(parsedDate.getTime())
        ? date
        : new Intl.DateTimeFormat('en', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(parsedDate);
};

const VitalReading = ({ label, value, unit, level, image, className }) => (
    <div className={`h_data ${className}`}>
        <span className="vital_icon"><img src={image} alt="" /></span>
        <p>{label}</p>
        <h4>{value == null ? '—' : `${value}${unit}`}</h4>
        <p>{level || 'No status available'}</p>
    </div>
);

const MainSection = ({ patient, isLoading }) => {
    const chartRef = useRef(null);
    const [historyRange, setHistoryRange] = useState(6);
    const [showAllInfo, setShowAllInfo] = useState(false);
    const diagnosisHistory = patient?.diagnosis_history ?? EMPTY_DIAGNOSIS_HISTORY;
    const latestDiagnosis = diagnosisHistory[0];
    const bloodPressure = latestDiagnosis?.blood_pressure;

    useEffect(() => {
        if (!chartRef.current || diagnosisHistory.length === 0) return undefined;

        const history = diagnosisHistory.slice(0, historyRange).reverse();
        const chart = new Chart(chartRef.current, {
            type: 'line',
            data: {
                labels: history.map(({ month, year }) => `${month}, ${year}`),
                datasets: [
                    {
                        label: 'Systolic',
                        data: history.map(({ blood_pressure }) => blood_pressure?.systolic?.value),
                        borderColor: '#e66fd2',
                        backgroundColor: '#e66fd2',
                        pointRadius: 3,
                        pointHoverRadius: 5,
                        borderWidth: 2,
                        tension: 0.4,
                    },
                    {
                        label: 'Diastolic',
                        data: history.map(({ blood_pressure }) => blood_pressure?.diastolic?.value),
                        borderColor: '#8c6fe6',
                        backgroundColor: '#8c6fe6',
                        pointRadius: 3,
                        pointHoverRadius: 5,
                        borderWidth: 2,
                        tension: 0.4,
                    },
                ],
            },
            options: {
                maintainAspectRatio: false,
                responsive: true,
                plugins: {
                    legend: { display: false },
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { maxRotation: 0, minRotation: 0 },
                    },
                    y: {
                        beginAtZero: false,
                        grid: { color: '#ded9e9' },
                    },
                },
            },
        });

        return () => chart.destroy();
    }, [diagnosisHistory, historyRange]);

    if (!patient) {
        return (
            <main>
                <p className="dashboard_state" role={isLoading ? 'status' : undefined}>
                    {isLoading ? 'Loading dashboard...' : 'Dashboard data is unavailable.'}
                </p>
            </main>
        );
    }

    const levelIcon = (level) => (
        level?.toLowerCase().includes('lower')
            ? <FaCaretDown className="icon" aria-hidden="true" />
            : <FaCaretUp className="icon" aria-hidden="true" />
    );
    const labResults = Array.isArray(patient.lab_results) ? patient.lab_results : [];
    const diagnosticList = Array.isArray(patient.diagnostic_list) ? patient.diagnostic_list : [];

    return (
        <main>
            <section className="diagnostic__section">
                <div className="diagnostic_history">
                    <h3 className="h2">Diagnosis History</h3>
                    <div className="chart_section">
                        <div className="chart_wrap">
                            <div className="chart_heading">
                                <h4>Blood Pressure</h4>
                                <label>
                                    <span className="visually-hidden">History range</span>
                                    <select
                                        value={historyRange}
                                        onChange={(event) => setHistoryRange(Number(event.target.value))}
                                    >
                                        <option value={6}>Last 6 months</option>
                                        <option value={12}>Last 12 months</option>
                                    </select>
                                </label>
                            </div>
                            <div className="chart_canvas">
                                <canvas ref={chartRef} aria-label="Blood pressure history" role="img" />
                            </div>
                        </div>
                        <div className="detail">
                            <span className="inline_it systo_color">
                                <span className="legend_dot" aria-hidden="true"></span>
                                <p>Systolic</p>
                            </span>
                            <h3>{bloodPressure?.systolic?.value ?? '—'}</h3>
                            <span className="inline_it">
                                {levelIcon(bloodPressure?.systolic?.levels)}
                                <p>{bloodPressure?.systolic?.levels || 'No status available'}</p>
                            </span>
                            <hr />
                            <span className="inline_it dia_color">
                                <span className="legend_dot" aria-hidden="true"></span>
                                <p>Diastolic</p>
                            </span>
                            <h3>{bloodPressure?.diastolic?.value ?? '—'}</h3>
                            <span className="inline_it">
                                {levelIcon(bloodPressure?.diastolic?.levels)}
                                <p>{bloodPressure?.diastolic?.levels || 'No status available'}</p>
                            </span>
                        </div>
                    </div>
                    {diagnosisHistory.length === 0 && (
                        <p className="dashboard_state">No diagnostic history available.</p>
                    )}
                    <div className="health_data">
                        <VitalReading
                            label="Respiratory Rate"
                            value={latestDiagnosis?.respiratory_rate?.value}
                            unit=" breaths/min"
                            level={latestDiagnosis?.respiratory_rate?.levels}
                            image={Respiratory}
                            className="breath_data"
                        />
                        <VitalReading
                            label="Temperature"
                            value={latestDiagnosis?.temperature?.value}
                            unit=" °F"
                            level={latestDiagnosis?.temperature?.levels}
                            image={Temperature}
                            className="temp_data"
                        />
                        <VitalReading
                            label="Heart Rate"
                            value={latestDiagnosis?.heart_rate?.value}
                            unit=" bpm"
                            level={latestDiagnosis?.heart_rate?.levels}
                            image={HeartBPM}
                            className="heart_data"
                        />
                    </div>
                </div>
                <div className="diagnostic__list">
                    <h3>Diagnostic List</h3>
                    <div className="table__scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">Problem/Diagnosis</th>
                                    <th scope="col">Description</th>
                                    <th scope="col">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {diagnosticList.map((diagnosis, index) => (
                                    <tr key={`${diagnosis.name}-${index}`}>
                                        <td>{diagnosis.name}</td>
                                        <td>{diagnosis.description}</td>
                                        <td>{diagnosis.status}</td>
                                    </tr>
                                ))}
                                {diagnosticList.length === 0 && (
                                    <tr><td colSpan="3">No diagnoses available.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            <section className="profile__section">
                <div className="patient_profile">
                    <div className="profile_dp">
                        <span>
                            <img src={patient.profile_picture} alt={`${patient.name} profile`} />
                        </span>
                        <h3>{patient.name}</h3>
                    </div>
                    <div className="bio">
                        <div className="bio_data">
                            <span><img src={BirthIcon} alt="" /></span>
                            <span>
                                <p>Date Of Birth</p>
                                <p>{formatDate(patient.date_of_birth)}</p>
                            </span>
                        </div>
                        <div className="bio_data">
                            <span>
                                <img src={patient.gender?.toLowerCase() === 'male' ? MaleIcon : FemaleIcon} alt="" />
                            </span>
                            <span>
                                <p>Gender</p>
                                <p>{patient.gender || 'Not provided'}</p>
                            </span>
                        </div>
                        <div className="bio_data">
                            <span><img src={PhoneIcon} alt="" /></span>
                            <span>
                                <p>Contact Info.</p>
                                <p>{patient.phone_number || 'Not provided'}</p>
                            </span>
                        </div>
                        <div className="bio_data">
                            <span><img src={PhoneIcon} alt="" /></span>
                            <span>
                                <p>Emergency Contacts</p>
                                <p>{patient.emergency_contact || 'Not provided'}</p>
                            </span>
                        </div>
                        <div className="bio_data">
                            <span><img src={InsuranceIcon} alt="" /></span>
                            <span>
                                <p>Insurance Provider</p>
                                <p>{patient.insurance_type || 'Not provided'}</p>
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="show_information"
                        aria-expanded={showAllInfo}
                        onClick={() => setShowAllInfo((visible) => !visible)}
                    >
                        {showAllInfo ? 'Hide Information' : 'Show All Information'}
                    </button>
                    {showAllInfo && (
                        <div className="profile_extra">
                            <p>Age</p>
                            <p>{patient.age ? `${patient.age} years` : 'Not provided'}</p>
                        </div>
                    )}
                </div>
                <div className="patient__result">
                    <div className="title_info">
                        <h3>Lab Results</h3>
                    </div>
                    <div className="result_col">
                        {labResults.map((result, index) => (
                            <div className="result_row" key={`${result}-${index}`}>
                                <p>{result}</p>
                                <FaDownload aria-hidden="true" />
                            </div>
                        ))}
                        {labResults.length === 0 && (
                            <p className="dashboard_state">No lab results available.</p>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default MainSection;
