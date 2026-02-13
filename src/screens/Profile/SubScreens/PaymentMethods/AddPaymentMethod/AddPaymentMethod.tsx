import React, { useState } from "react";
import "./addpaymentmethod.css";

interface AddCardProps {
  onCancel: () => void;
  onSave: (data: {
    brand: string;
    number: string;
    holder: string;
    expiry: string;
    cvv: string;
  }) => void;
}

interface CardForm {
  brand: string;
  number: string;
  holder: string;
  expiry: string;
  cvv: string;
}

const AddCardSubScreen: React.FC<AddCardProps> = ({
  onCancel,
  onSave,
}) => {

  const [form, setForm] = useState<CardForm>({
    brand: "",
    number: "",
    holder: "",
    expiry: "",
    cvv: "",
  });

  /* Detect card brand automatically */
  const detectBrand = (number: string) => {
    const clean = number.replace(/\s+/g, "");

    if (/^4/.test(clean)) return "VISA";
    if (/^(5[1-5])/.test(clean)) return "MASTERCARD";
    if (/^3[47]/.test(clean)) return "AMEX";
    if (/^6(?:011|5)/.test(clean)) return "DISCOVER";

    return "";
  };

  /* Handle input change */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "number") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim();

      const brandDetected = detectBrand(formatted);

      setForm(prev => ({
        ...prev,
        number: formatted,
        brand: brandDetected,
      }));

      return;
    }

    if (name === "cvv") {
      const numeric = value.replace(/\D/g, "").slice(0, 4);

      setForm(prev => ({
        ...prev,
        cvv: numeric,
      }));

      return;
    }

    setForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  /* Format card number preview */
  const formatCardNumber = (num: string) => {
    if (!num) return "•••• •••• •••• ••••";
    return num;
  };

  /* Validate form */
  const isValid = () => {
    return (
      form.brand.trim() !== "" &&
      form.number.replace(/\s/g, "").length >= 12 &&
      form.holder.trim() !== "" &&
      form.expiry.trim().length >= 4 &&
      form.cvv.trim().length >= 3
    );
  };

  /* Submit card */
  const handleSubmit = () => {
    if (!isValid()) return;
    onSave(form);
  };

  return (
    <div className="addcard-screen">

      <header className="addcard-header">
        <button
          className="addcard-back"
          onClick={onCancel}
        >
          ← Volver
        </button>

        <div>
          <h1 className="addcard-title">
            Agregar tarjeta
          </h1>
          <p className="addcard-subtitle">
            Ingresa los datos de tu método de pago
          </p>
        </div>
      </header>

      <div className="card-preview">

        <div className="card-chip" />

        <div className="card-brand">
          {form.brand || "TARJETA"}
        </div>

        <div className="card-number">
          {formatCardNumber(form.number)}
        </div>

        <div className="card-bottom">

          <div className="card-holder">
            <span className="card-label">
              Titular
            </span>
            <span className="card-value">
              {form.holder || "NOMBRE COMPLETO"}
            </span>
          </div>

          <div className="card-expiry">
            <span className="card-label">
              Expira
            </span>
            <span className="card-value">
              {form.expiry || "MM/AA"}
            </span>
          </div>

        </div>

      </div>

      <div className="addcard-form">

        <div className="addcard-group">
          <label>Marca detectada</label>
          <input
            name="brand"
            value={form.brand}
            readOnly
          />
        </div>

        <div className="addcard-group">
          <label>Número de tarjeta</label>
          <input
            name="number"
            placeholder="0000 0000 0000 0000"
            value={form.number}
            onChange={handleChange}
            inputMode="numeric"
          />
        </div>

        <div className="addcard-group">
          <label>Nombre del titular</label>
          <input
            name="holder"
            placeholder="Nombre completo"
            value={form.holder}
            onChange={handleChange}
          />
        </div>

        <div className="row">

          <div className="addcard-group">
            <label>Fecha de expiración</label>
            <input
              name="expiry"
              placeholder="MM/AA"
              value={form.expiry}
              onChange={handleChange}
            />
          </div>

          <div className="addcard-group">
            <label>Código de seguridad</label>
            <input
              name="cvv"
              placeholder="CVV"
              value={form.cvv}
              onChange={handleChange}
              inputMode="numeric"
              type="password"
            />
          </div>

        </div>

        <button
          className="save-card-btn"
          onClick={handleSubmit}
          disabled={!isValid()}
        >
          Guardar tarjeta
        </button>

      </div>

    </div>
  );
};

export default AddCardSubScreen;
