import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authcontext";
import axios from "axios";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/events").then(res => setEvents(res.data));
  }, []);

  const createEvent = async () => {
    const token = localStorage.getItem("token");
    await axios.post("http://localhost:5000/api/events", newEvent, {
      headers: { Authorization: `Bearer ${token}` },
    });
    window.location.reload();
  };

  return (
    <div>
      <h1>Welcome {user?.role}</h1>

      {user?.role === "organizer" && (
        <div>
          <input placeholder="Title" onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
          <input placeholder="Date" type="date" onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
          <input placeholder="Location" onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
          <textarea placeholder="Description" onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} />
          <button onClick={createEvent}>Create Event</button>
        </div>
      )}

      <ul>
        {events.map((e) => (
          <li key={e._id}>
            <h2>{e.title}</h2>
            <p>{e.description}</p>
            <p>{new Date(e.date).toLocaleDateString()}</p>
            <p>Registrations: {e.registrations}</p>
            {user?.role === "user" && (
              <button onClick={async () => {
                const token = localStorage.getItem("token");
                await axios.post(`http://localhost:5000/api/register/${e._id}`, {}, {
                  headers: { Authorization: `Bearer ${token}` },
                });
                window.location.reload();
              }}>
                Register
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
