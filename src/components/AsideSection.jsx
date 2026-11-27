import { FaEllipsis, FaMagnifyingGlass } from 'react-icons/fa6'

const AsideSection = ({ patients, selectedIndex, onSelect, isLoading }) => {
    return (
        <aside>
            <div className="title_info">
                <h3>Patients</h3>
                <FaMagnifyingGlass className="search_icon" aria-label="Search patients" />
            </div>
            <div className="patients_col">
                {isLoading && <p className="dashboard_state">Loading patients...</p>}
                {!isLoading && patients.length === 0 && (
                    <p className="dashboard_state">No patients found.</p>
                )}
                {patients.map((patient, index) => (
                    <button
                        className={`patient_row${index === selectedIndex ? ' select' : ''}`}
                        key={`${patient.name}-${index}`}
                        type="button"
                        aria-pressed={index === selectedIndex}
                        onClick={() => onSelect(index)}
                    >
                        <span className="patient_info">
                            <span className="patient_dp">
                                <img src={patient.profile_picture} alt="" />
                            </span>
                            <span>
                                <h5>{patient.name}</h5>
                                <p>{patient.gender}, {patient.age}</p>
                            </span>
                        </span>
                        <FaEllipsis className="patient_menu_icon" aria-hidden="true" />
                    </button>
                ))}
            </div>
        </aside>
    )
}

export default AsideSection