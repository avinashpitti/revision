function Employee({ name, role, salary }) {
    return (
        <div className="employee-card">
            <h2>{name}</h2>
            <p>Role: {role}</p>
            <p>Salary: ₹{salary}</p>
        </div>
    );
}

export default Employee;