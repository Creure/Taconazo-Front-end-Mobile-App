import React from "react";
import "./profile.css";

interface ProfileScreenProps {
  fullName?: string;
}

const getDisplayName = (fullName?: string) => {
  if (!fullName) return "Cliente";
  const parts = fullName.trim().split(" ");
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[1]}`;
};

const Arrow = () => <span className="arrow">›</span>;

const ProfileScreen: React.FC<ProfileScreenProps> = ({
  fullName = "Argenis Cancu",
}) => {
  const displayName = getDisplayName(fullName);

  return (
    <div className="profile-screen">

      <header className="profile-header">
        <div className="avatar">{displayName.charAt(0)}</div>
        <h1>{displayName}</h1>
        <p>Cuenta Taconazo</p>
      </header>

      <main className="profile-content">

        <section className="profile-section">
          <div className="profile-item">
            <span>Información personal</span>
            <Arrow />
          </div>

          <div className="profile-item">
            <span>Direcciones</span>
            <Arrow />
          </div>
        </section>

        <section className="wallet-card">
          <div>
            <h3>Agregar tarjeta de crédito o débito</h3>
          </div>
          <Arrow />
        </section>


        <section className="profile-section">

          <div className="profile-item help-item">

           

            <span>Ayuda</span>
            <Arrow />
          </div>

          <div className="profile-item">
            <span>Información legal</span>
            <Arrow />
          </div>

        </section>

        <section className="logout-section">
          <div className="logout-item">Cerrar sesión</div>
        </section>

      </main>

    </div>
  );
};

export default ProfileScreen;
