import { useState, useRef, useEffect } from 'react';
import { Settings, Bell, Lock, Palette, Save, Calendar, PenTool, Upload, Trash2, Download, CheckCircle, X, AlertCircle } from 'lucide-react';
import './ConfiguracionCoordModule.css';


const CONFIG_DEFAULT = {
  notifInformesPendientes: true,
  notifNuevosInformes: true,
  notifUsuariosPendientes: true,
  emailNotif: true,
  tema: 'claro',
  idioma: 'es',
  fechaLimiteInformes: '2025-11-30',
  recordatorioAutomatico: true,
  diasAntes: '3',
  tieneSignatura: false,
  nombreSignatura: '',
  cargoSignatura: 'Coordinador Académico',
};

function SwitchToggle({ checked, onChange }) {
  return (
    <label className="switch">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="switch-slider"></span>
    </label>
  );
}

export function ConfiguracionCoordModule() {
  const [tabActivo, setTabActivo] = useState('general');
  const [tabFirma, setTabFirma] = useState('dibujar');
  const [config, setConfig] = useState(CONFIG_DEFAULT);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [signatureData, setSignatureData] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [passwordData, setPasswordData] = useState({ cambiarPassword: false, actual: '', nueva: '', confirmar: '' });
  const canvasRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('stimi_coord_config');
    const savedSig = localStorage.getItem('stimi_coord_signature');
    if (saved) { try { setConfig(JSON.parse(saved)); } catch(e) {} }
    if (savedSig) setSignatureData(savedSig);
  }, []);

  const handleConfig = (campo, valor) => {
    setConfig(prev => ({ ...prev, [campo]: valor }));
    setHasUnsaved(true);
  };

  const handleSave = () => {
    const fechaLimite = new Date(config.fechaLimiteInformes);
    if (fechaLimite < new Date()) { alert('La fecha límite debe ser posterior a hoy'); return; }
    localStorage.setItem('stimi_coord_config', JSON.stringify(config));
    setHasUnsaved(false);
    alert('Configuración guardada exitosamente');
  };

  const handleCancelar = () => {
    if (hasUnsaved && window.confirm('¿Descartar cambios?')) {
      const saved = localStorage.getItem('stimi_coord_config');
      if (saved) setConfig(JSON.parse(saved));
      setHasUnsaved(false);
    }
  };

  const handlePasswordChange = () => {
    if (!passwordData.actual || !passwordData.nueva || !passwordData.confirmar) { alert('Completa todos los campos'); return; }
    if (passwordData.nueva !== passwordData.confirmar) { alert('Las contraseñas no coinciden'); return; }
    if (passwordData.nueva.length < 8) { alert('Mínimo 8 caracteres'); return; }
    alert('Contraseña actualizada exitosamente');
    setPasswordData({ cambiarPassword: false, actual: '', nueva: '', confirmar: '' });
  };

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    ctx.beginPath();
    ctx.moveTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    ctx.lineTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    canvasRef.current.getContext('2d').clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setSignatureData(null);
  };

  const saveSignature = () => {
    if (!config.nombreSignatura) { alert('Ingresa tu nombre completo primero'); return; }
    const dataURL = canvasRef.current.toDataURL('image/png');
    setSignatureData(dataURL);
    localStorage.setItem('stimi_coord_signature', dataURL);
    handleConfig('tieneSignatura', true);
    alert('Firma guardada exitosamente');
  };

  const deleteSignature = () => {
    if (window.confirm('¿Eliminar firma digital?')) {
      clearCanvas();
      localStorage.removeItem('stimi_coord_signature');
      handleConfig('tieneSignatura', false);
    }
  };

  const downloadSignature = () => {
    const link = document.createElement('a');
    link.download = `firma_coord_${config.nombreSignatura.replace(/\s+/g, '_')}.png`;
    link.href = signatureData;
    link.click();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!config.nombreSignatura) { alert('Ingresa tu nombre primero'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
        ctx.drawImage(img, (canvas.width - img.width * scale) / 2, (canvas.height - img.height * scale) / 2, img.width * scale, img.height * scale);
        const dataURL = canvas.toDataURL('image/png');
        setSignatureData(dataURL);
        localStorage.setItem('stimi_coord_signature', dataURL);
        handleConfig('tieneSignatura', true);
        alert('Firma cargada exitosamente');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const resetDefaults = () => {
    if (window.confirm('¿Restaurar configuración por defecto?')) {
      setConfig(CONFIG_DEFAULT);
      localStorage.setItem('stimi_coord_config', JSON.stringify(CONFIG_DEFAULT));
      setHasUnsaved(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'firma', label: 'Firma Digital' },
    { id: 'seguridad', label: 'Seguridad' },
    { id: 'sistema', label: 'Sistema' },
  ];

  return (
    <div className="config-container">

      <div className="config-header">
        <div>
          <h1>Configuración del Sistema</h1>
          <p>Personaliza el sistema de coordinación</p>
        </div>
        {hasUnsaved && <span className="badge-sin-guardar">Cambios sin guardar</span>}
      </div>

      <div className="tabs-lista">
        {tabs.map(t => (
          <button key={t.id} className={`tab-btn ${tabActivo === t.id ? 'activo' : ''}`} onClick={() => setTabActivo(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB GENERAL */}
      {tabActivo === 'general' && (
        <>
          <div className="config-card">
            <div className="config-card-header">
              <h2><Bell size={18} color="#16a34a" /> Notificaciones</h2>
              <p>Configura las alertas del sistema</p>
            </div>
            <div className="config-card-body">
              {[
                { campo: 'notifInformesPendientes', label: 'Informes pendientes de revisión', desc: 'Alertas cuando hay informes nuevos para revisar' },
                { campo: 'notifNuevosInformes', label: 'Nuevos informes recibidos', desc: 'Notificación inmediata al recibir informes' },
                { campo: 'notifUsuariosPendientes', label: 'Usuarios pendientes de aprobación', desc: 'Alertas de nuevos registros por aprobar' },
                { campo: 'emailNotif', label: 'Notificaciones por correo electrónico', desc: 'Recibir copia de notificaciones en tu email' },
              ].map(item => (
                <div key={item.campo} className="switch-fila">
                  <div className="switch-fila-info">
                    <label>{item.label}</label>
                    <p>{item.desc}</p>
                  </div>
                  <SwitchToggle checked={config[item.campo]} onChange={v => handleConfig(item.campo, v)} />
                </div>
              ))}
            </div>
          </div>

          <div className="config-card">
            <div className="config-card-header">
              <h2><Calendar size={18} color="#16a34a" /> Períodos de Carga</h2>
              <p>Configura fechas límite y recordatorios</p>
            </div>
            <div className="config-card-body">
              <div className="config-field">
                <label>Fecha límite para carga de informes</label>
                <input
                  className="config-input"
                  type="date"
                  value={config.fechaLimiteInformes}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => handleConfig('fechaLimiteInformes', e.target.value)}
                />
                <p style={{ fontSize: '0.78rem', color: '#9ca3af', marginTop: '0.25rem' }}>Los instructores podrán cargar informes hasta esta fecha</p>
              </div>

              <div className="switch-fila">
                <div className="switch-fila-info">
                  <label>Recordatorio automático</label>
                  <p>Enviar recordatorio a instructores antes de la fecha límite</p>
                </div>
                <SwitchToggle checked={config.recordatorioAutomatico} onChange={v => handleConfig('recordatorioAutomatico', v)} />
              </div>

              {config.recordatorioAutomatico && (
                <div className="config-field" style={{ paddingLeft: '1rem', borderLeft: '2px solid #86efac', background: '#f0fdf4', padding: '0.875rem', borderRadius: '0.5rem' }}>
                  <label>Días de anticipación para recordatorio</label>
                  <select className="config-select" value={config.diasAntes} onChange={e => handleConfig('diasAntes', e.target.value)}>
                    <option value="1">1 día antes</option>
                    <option value="2">2 días antes</option>
                    <option value="3">3 días antes</option>
                    <option value="5">5 días antes</option>
                    <option value="7">7 días antes</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          <div className="config-card">
            <div className="config-card-header">
              <h2><Palette size={18} color="#16a34a" /> Apariencia</h2>
              <p>Personaliza la interfaz del sistema</p>
            </div>
            <div className="config-card-body">
              <div className="config-field">
                <label>Tema</label>
                <select className="config-select" value={config.tema} onChange={e => handleConfig('tema', e.target.value)}>
                  <option value="claro">Claro</option>
                  <option value="oscuro">Oscuro (Próximamente)</option>
                </select>
              </div>
              <div className="config-field">
                <label>Idioma</label>
                <select className="config-select" value={config.idioma} onChange={e => handleConfig('idioma', e.target.value)}>
                  <option value="es">Español</option>
                  <option value="en">English (Próximamente)</option>
                </select>
              </div>
            </div>
          </div>
        </>
      )}

      {/* TAB FIRMA */}
      {tabActivo === 'firma' && (
        <div className="config-card">
          <div className="config-card-header">
            <h2><PenTool size={18} color="#16a34a" /> Gestión de Firma Digital</h2>
            <p>Configura tu firma para validar informes automáticamente</p>
          </div>
          <div className="config-card-body">
            <div className="alerta-info">
              Tu firma digital se aplicará automáticamente a todos los informes que valides. Solo se agrega cuando el informe ha sido marcado como "Validado".
            </div>

            {config.tieneSignatura && signatureData ? (
              <div className="firma-activa">
                <div className="firma-activa-header">
                  <div className="firma-activa-label"><CheckCircle size={18} /> Firma digital activa</div>
                  <div className="firma-activa-btns">
                    <button className="btn-descargar-firma" onClick={downloadSignature}><Download size={14} /> Descargar</button>
                    <button className="btn-eliminar-firma" onClick={deleteSignature}><Trash2 size={14} /> Eliminar</button>
                  </div>
                </div>
                <div className="firma-preview">
                  <img src={signatureData} alt="Firma digital" />
                  <div className="firma-preview-info">
                    {config.nombreSignatura && <div><strong>{config.nombreSignatura}</strong></div>}
                    {config.cargoSignatura && <div>{config.cargoSignatura}</div>}
                  </div>
                </div>
              </div>
            ) : (
              <div className="firma-form">
                <div className="config-field">
                  <label>Nombre completo *</label>
                  <input className="config-input" type="text" placeholder="Ej: Dr. Juan Carlos Pérez" value={config.nombreSignatura} onChange={e => handleConfig('nombreSignatura', e.target.value)} />
                </div>
                <div className="config-field">
                  <label>Cargo</label>
                  <input className="config-input" type="text" value={config.cargoSignatura} onChange={e => handleConfig('cargoSignatura', e.target.value)} />
                </div>

                <div className="tabs-firma">
                  <div className="tabs-firma-lista">
                    <button className={`tab-firma-btn ${tabFirma === 'dibujar' ? 'activo' : ''}`} onClick={() => setTabFirma('dibujar')}>Dibujar firma</button>
                    <button className={`tab-firma-btn ${tabFirma === 'subir' ? 'activo' : ''}`} onClick={() => setTabFirma('subir')}>Subir imagen</button>
                  </div>

                  {tabFirma === 'dibujar' && (
                    <>
                      <div className="canvas-wrapper">
                        <canvas ref={canvasRef} width={600} height={200} className="canvas-firma"
                          onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing}
                        />
                      </div>
                      <p className="canvas-hint">Usa el mouse para dibujar tu firma.</p>
                      <div className="firma-btns">
                        <button className="btn-limpiar" onClick={clearCanvas}><Trash2 size={14} /> Limpiar</button>
                        <button className="btn-guardar-firma" onClick={saveSignature} disabled={!config.nombreSignatura}>
                          <Save size={14} /> Guardar firma
                        </button>
                      </div>
                    </>
                  )}

                  {tabFirma === 'subir' && (
                    <div className="upload-area" onClick={() => document.getElementById('sig-coord-upload').click()}>
                      <Upload size={40} color="#9ca3af" />
                      <input id="sig-coord-upload" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileUpload} />
                      <button className="btn-subir"><Upload size={14} /> Seleccionar imagen</button>
                      <p>Formatos: PNG, JPG. Máximo 2MB</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB SEGURIDAD */}
      {tabActivo === 'seguridad' && (
        <div className="config-card">
          <div className="config-card-header">
            <h2><Lock size={18} color="#16a34a" /> Seguridad de la Cuenta</h2>
            <p>Gestiona la seguridad de tu cuenta</p>
          </div>
          <div className="config-card-body">
            <div className="switch-fila">
              <div className="switch-fila-info">
                <label>Cambiar contraseña</label>
                <p>Actualiza tu contraseña periódicamente</p>
              </div>
              <SwitchToggle checked={passwordData.cambiarPassword} onChange={v => setPasswordData(p => ({ ...p, cambiarPassword: v }))} />
            </div>

            {passwordData.cambiarPassword && (
              <div className="password-form">
                <div className="alerta-neutra">La contraseña debe tener al menos 8 caracteres e incluir letras y números.</div>
                {[
                  { label: 'Contraseña actual *', field: 'actual' },
                  { label: 'Nueva contraseña *', field: 'nueva' },
                  { label: 'Confirmar contraseña *', field: 'confirmar' },
                ].map(f => (
                  <div key={f.field} className="config-field">
                    <label>{f.label}</label>
                    <input className="config-input" type="password" value={passwordData[f.field]} onChange={e => setPasswordData(p => ({ ...p, [f.field]: e.target.value }))} />
                    {f.field === 'nueva' && passwordData.nueva && (
                      <div className="password-requisitos">
                        <span className={`req ${passwordData.nueva.length >= 8 ? 'ok' : 'no'}`}>{passwordData.nueva.length >= 8 ? '✓' : '○'} Al menos 8 caracteres</span>
                        <span className={`req ${/[a-zA-Z]/.test(passwordData.nueva) ? 'ok' : 'no'}`}>{/[a-zA-Z]/.test(passwordData.nueva) ? '✓' : '○'} Contiene letras</span>
                        <span className={`req ${/\d/.test(passwordData.nueva) ? 'ok' : 'no'}`}>{/\d/.test(passwordData.nueva) ? '✓' : '○'} Contiene números</span>
                      </div>
                    )}
                    {f.field === 'confirmar' && passwordData.confirmar && (
                      <span className={`req-coincide ${passwordData.nueva === passwordData.confirmar ? 'ok' : 'no'}`}>
                        {passwordData.nueva === passwordData.confirmar ? '✓ Las contraseñas coinciden' : '✗ No coinciden'}
                      </span>
                    )}
                  </div>
                ))}
                <button className="btn-actualizar-pass" onClick={handlePasswordChange}>
                  <Lock size={16} /> Actualizar contraseña
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB SISTEMA */}
      {tabActivo === 'sistema' && (
        <>
          <div className="config-card">
            <div className="config-card-header">
              <h2><Settings size={18} color="#16a34a" /> Información del Sistema</h2>
            </div>
            <div className="config-card-body">
              <div className="sistema-tabla">
                {[
                  ['Versión', 'STIMI v1.0.0'],
                  ['Regional', 'Huila'],
                  ['Centro', 'Gestión y Desarrollo Sostenible Surcolombiano'],
                  ['Sede', 'Yamboro'],
                  ['Rol', 'Coordinador Académico'],
                  ['Última actualización', 'Noviembre 2025'],
                ].map(([k, v]) => (
                  <div key={k} className="sistema-fila">
                    <span>{k}:</span><span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="acerca-card">
            <h3>Acerca de STIMI</h3>
            <p><strong>Sistema de Trazabilidad de Informes Mensuales de Instructores</strong></p>
            <p>Plataforma integral para la gestión académica del SENA, diseñada para optimizar la generación, revisión y validación de informes mensuales.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge badge-verde">GC - Gestión Contractual</span>
              <span className="badge badge-azul">GF - Gestión Financiera</span>
            </div>
          </div>

          <div className="zona-peligro">
            <div className="zona-peligro-header">
              <h2>Zona de Peligro</h2>
              <p>Acciones irreversibles</p>
            </div>
            <div className="zona-peligro-body">
              <button className="btn-restaurar" onClick={resetDefaults}>
                <X size={16} /> Restaurar configuración por defecto
              </button>
            </div>
          </div>
        </>
      )}

      <div className="config-footer">
        <div className="config-footer-aviso">
          {hasUnsaved && <><AlertCircle size={16} /> Tienes cambios sin guardar</>}
        </div>
        <div className="config-footer-btns">
          <button className="btn-cancelar" onClick={handleCancelar}><X size={16} /> Cancelar</button>
          <button className="btn-guardar-config" onClick={handleSave} disabled={!hasUnsaved}>
            <Save size={16} /> Guardar configuración
          </button>
        </div>
      </div>

    </div>
  );
}