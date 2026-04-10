import { useEffect, useState } from "react";

function App() {
  const [services, setServices] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("");

  const [form, setForm] = useState({
    clientName: "",
    clientEmail: "",
    date: "",
    time: "",
    serviceId: ""
  });

  // Cargar datos
  const loadData = () => {
    fetch("/api/services")
      .then(res => res.json())
      .then(setServices);

    let url = "/api/appointments";
    if (filter) url += `?status=${filter}`;

    fetch(url)
      .then(res => res.json())
      .then(setAppointments);
  };

  useEffect(() => {
    loadData();
  }, [filter]);

  // Manejar formulario
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Crear cita
  const createAppointment = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      setForm({
        clientName: "",
        clientEmail: "",
        date: "",
        time: "",
        serviceId: ""
      });
      loadData();
    } else {
      alert("Error al crear cita");
    }
  };

  // Cambiar estado
  const updateStatus = async (id, status) => {
    await fetch(`/api/appointments/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    loadData();
  };

  // Eliminar
  const deleteAppointment = async (id) => {
    await fetch(`/api/appointments/${id}`, {
      method: "DELETE"
    });
    loadData();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📅 BookIt</h1>

      {/* FORMULARIO */}
      <h2>Crear cita</h2>
      <form onSubmit={createAppointment} style={{ marginBottom: "20px" }}>
        <input
          name="clientName"
          placeholder="Nombre"
          value={form.clientName}
          onChange={handleChange}
          required
        />
        <input
          name="clientEmail"
          placeholder="Correo"
          value={form.clientEmail}
          onChange={handleChange}
          required
        />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />

        <select name="serviceId" value={form.serviceId} onChange={handleChange} required>
          <option value="">Seleccionar servicio</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button type="submit">Crear</button>
      </form>

      {/* FILTRO */}
      <h2>Filtrar</h2>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">Todas</option>
        <option value="PENDING">Pendientes</option>
        <option value="DONE">Atendidas</option>
        <option value="CANCELLED">Canceladas</option>
      </select>

      {/* LISTA */}
      <h2>Citas</h2>
      <ul>
        {appointments.map(a => (
          <li key={a.id} style={{ marginBottom: "10px" }}>
            <b>{a.clientName}</b> ({a.clientEmail}) <br />
            {a.date} {a.time} <br />
            Servicio: {a.Service?.name} <br />
            Estado: <b>{a.status}</b> <br />

            {a.status === "PENDING" && (
              <>
                <button onClick={() => updateStatus(a.id, "DONE")}>
                  Marcar como DONE
                </button>
                <button onClick={() => updateStatus(a.id, "CANCELLED")}>
                  Cancelar
                </button>
              </>
            )}

            <button onClick={() => deleteAppointment(a.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;