import React, { useState } from "react";
import "./PersonalInfo.css";

interface InfoItem {
  key: string;
  label: string;
  value: string;
}

const initialData: InfoItem[] = [
  { key: "firstName", label: "Nombre", value: "Argenis" },
  { key: "lastName", label: "Apellido", value: "Cancu" },
  { key: "email", label: "Correo electrónico", value: "argeniscancu@email.com" },
  { key: "phone", label: "Número de teléfono", value: "+1 809 000 0000" },
  { key: "birthDate", label: "Fecha de nacimiento", value: "01 Enero 1990" },
  { key: "gender", label: "Género", value: "Masculino" },
];

const PersonalInfoScreen: React.FC = () => {
  const [data, setData] = useState(initialData);
  const [editingKey, setEditingKey] = useState<string | null>(null);

  const handleChange = (key: string, value: string) => {
    setData((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, value } : item
      )
    );
  };

  return (
    <div className="pi-container">

      <header className="pi-header">
        <div className="pi-avatar-wrapper">

          <div className="pi-avatar">
            A
          </div>

          <button className="pi-avatar-edit">
            Editar
          </button>

        </div>

        <h1>
          Información personal
        </h1>

        <p>
          Administra tus datos personales
        </p>
      </header>

      <main className="pi-content">

        {data.map((item) => (
          <div key={item.key} className="pi-card">

            <div className="pi-left">
              <span className="pi-label">
                {item.label}
              </span>

              {editingKey === item.key ? (
                <input
                  className="pi-input"
                  value={item.value}
                  onChange={(e) =>
                    handleChange(item.key, e.target.value)
                  }
                />
              ) : (
                <span className="pi-value">
                  {item.value}
                </span>
              )}
            </div>

            {editingKey === item.key ? (
              <button
                className="pi-save-btn"
                onClick={() => setEditingKey(null)}
              >
                Guardar
              </button>
            ) : (
              <button
                className="pi-edit-btn"
                onClick={() => setEditingKey(item.key)}
              >
                Editar
              </button>
            )}

          </div>
        ))}

      </main>

    </div>
  );
};

export default PersonalInfoScreen;
