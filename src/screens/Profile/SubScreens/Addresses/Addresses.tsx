import React from "react";
import "./addresses.css";

interface AddressItem {
  id: number;
  label: string;
  address: string;
  reference?: string;
  isPrimary?: boolean;
}

const addresses: AddressItem[] = [
  {
    id: 1,
    label: "Casa",
    address: "Av. Tiradentes #10",
    reference: "Apartamento 2B",
    isPrimary: true,
  },
  {
    id: 2,
    label: "Trabajo",
    address: "Zona Colonial Calle El Conde",
    reference: "Frente al parque",
  },
];

const AddressScreen: React.FC = () => {
  return (
    <div className="address-screen">

      <header className="address-header">
        <h1>Direcciones</h1>
        <button className="add-address-btn">
          + Agregar
        </button>
      </header>

      <div className="address-list">

        {addresses.map((item) => (
          <div
            key={item.id}
            className={`address-card ${
              item.isPrimary ? "primary" : ""
            }`}
          >
            <div className="address-left">

              <div className="address-label">
                {item.label}
              </div>

              <div className="address-text">
                {item.address}
              </div>

              {item.reference && (
                <div className="address-reference">
                  {item.reference}
                </div>
              )}

            </div>

            <div className="address-right">

              {item.isPrimary && (
                <span className="primary-badge">
                  Principal
                </span>
              )}

              <div className="address-actions">

                <button className="edit-btn">
                  Editar
                </button>

                <button className="delete-btn">
                  Eliminar
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default AddressScreen;
