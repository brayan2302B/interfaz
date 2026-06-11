import { useState } from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import './OlvideContrasena.css';

export function OlvideContrasena({ onVolverLogin }) {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div className="olvide-container">
      <div className="olvide-card">

        <div className="olvide-logo">
          <img src="/logo-sena.png" alt="Logo SENA" />
        </div>

        <div className="olvide-titulo">
          <h1>{enviado ? '¡Enlace Enviado!' : 'Recuperar Contraseña'}</h1>
          <p>
            {enviado
              ? `Revisa tu correo ${email} y sigue las instrucciones para restablecer tu contraseña.`
              : 'Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.'
            }
          </p>
        </div>

        {!enviado ? (
          <>
            <form onSubmit={handleSubmit}>
              <div className="olvide-field">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  id="email"
                  type="email"
                  placeholder="ejemplo@sena.edu.co"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-enviar">
                Enviar Enlace
              </button>
            </form>

            <div className="olvide-volver">
              <button className="btn-volver" onClick={onVolverLogin}>
                <ArrowLeft size={16} />
                Volver al inicio de sesión
              </button>
            </div>
          </>
        ) : (
          <div className="olvide-exito">
            <div className="olvide-exito-icono">
              <CheckCircle size={32} color="#ffffff" />
            </div>
            <button className="btn-enviar" onClick={onVolverLogin}>
              Volver al inicio de sesión
            </button>
          </div>
        )}

      </div>
    </div>
  );
}