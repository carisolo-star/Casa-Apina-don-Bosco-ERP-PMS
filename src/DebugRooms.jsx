import React from "react";
import { supabase } from "./supabase";

export default function Rooms() {
  const [rooms, setRooms] = React.useState([]);

  React.useEffect(() => {
    async function loadRooms() {
      const { data, error } = await supabase.from("rooms").select("*");
      if (error) console.error("Errore Supabase:", error);
      else setRooms(data);
    }
    loadRooms();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Camere Disponibili
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {rooms.length === 0 ? (
          <p style={{ gridColumn: "1/-1", textAlign: "center" }}>
            Nessuna camera trovata
          </p>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              style={{
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}
            >
              <h2 style={{ margin: 0 }}>{room.name}</h2>
              <p style={{ margin: 0 }}>Posti: {room.capacity}</p>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "#555" }}>
                {room.description}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
