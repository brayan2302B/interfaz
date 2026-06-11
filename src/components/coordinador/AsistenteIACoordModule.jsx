import { useState, useEffect, useRef } from 'react';
import { Bot, Send, Lightbulb, FileText, BarChart3, Users, Sparkles, AlertTriangle, Download, Trash2, Copy } from 'lucide-react';
import './AsistenteIACoordModule.css';

const SISTEMA_DATA = {
  instructores: [
    { nombre: 'María González', fichas: 3, informesPendientes: 2, aprendices: 77, cumplimiento: 85 },
    { nombre: 'Carlos Rodríguez', fichas: 2, informesPendientes: 0, aprendices: 52, cumplimiento: 100 },
    { nombre: 'Ana Martínez', fichas: 4, informesPendientes: 2, aprendices: 88, cumplimiento: 70 },
    { nombre: 'Juan Pérez', fichas: 3, informesPendientes: 1, aprendices: 65, cumplimiento: 90 },
    { nombre: 'Pedro Gómez', fichas: 2, informesPendientes: 1, aprendices: 48, cumplimiento: 88 },
  ],
  informes: { total: 25, pendientes: 8, validados: 15, rechazados: 2 },
};

const SUGERENCIAS = [
  { icon: BarChart3, text: 'Genera un reporte de cumplimiento mensual', color: '#2563eb' },
  { icon: AlertTriangle, text: 'Identifica instructores con informes pendientes', color: '#dc2626' },
  { icon: FileText, text: 'Analiza el estado de los informes GC y GF', color: '#16a34a' },
  { icon: Users, text: 'Análisis de carga de trabajo por instructor', color: '#7c3aed' },
];

function processCommand(msg) {
  const m = msg.toLowerCase();
  const inst = SISTEMA_DATA.instructores;
  const totalInst = inst.length;
  const conPendientes = inst.filter(i => i.informesPendientes > 0).length;
  const cumPromedio = Math.round(inst.reduce((a, i) => a + i.cumplimiento, 0) / totalInst);

  if (m.includes('cumplimiento') || m.includes('reporte mensual')) {
    return `📊 REPORTE DE CUMPLIMIENTO — NOVIEMBRE 2025\n\nResumen General:\n• Total instructores: ${totalInst}\n• Cumplimiento promedio: ${cumPromedio}%\n• Instructores al día: ${totalInst - conPendientes}/${totalInst}\n• Con pendientes: ${conPendientes}\n\nInformes:\n• Total recibidos: ${SISTEMA_DATA.informes.total}\n• Pendientes de revisión: ${SISTEMA_DATA.informes.pendientes}\n• Validados: ${SISTEMA_DATA.informes.validados}\n• Rechazados: ${SISTEMA_DATA.informes.rechazados}\n\nTop Instructores:\n${inst.sort((a, b) => b.cumplimiento - a.cumplimiento).slice(0, 3).map((i, idx) => `${idx + 1}. ${i.nombre}: ${i.cumplimiento}%`).join('\n')}\n\n💡 Recomendación: Enviar recordatorio a los ${conPendientes} instructores con pendientes.`;
  }

  if (m.includes('pendientes') || m.includes('identifica')) {
    const pendientes = inst.filter(i => i.informesPendientes > 0);
    if (pendientes.length === 0) return '✅ Todos los instructores están al día con sus informes.';
    return `🔴 INSTRUCTORES CON INFORMES PENDIENTES\n\n${pendientes.map(i => `${i.nombre}\n• Pendientes: ${i.informesPendientes}\n• Fichas: ${i.fichas} • Aprendices: ${i.aprendices}\n• Cumplimiento: ${i.cumplimiento}%`).join('\n\n')}\n\n📧 Recomendación: Enviar recordatorio individual a cada instructor.`;
  }

  if (m.includes('gc') || m.includes('gf') || m.includes('analiza')) {
    return `📄 ANÁLISIS DE INFORMES GC Y GF\n\nGestión Contractual (GC - GTH-F-062 V10):\n• Total: 12 • Pendientes: 4 • Validados: 7 • Rechazados: 1\n• Rechazo frecuente: Anexos fotográficos incompletos\n\nGestión Financiera (GF):\n• Total: 10 • Pendientes: 3 • Validados: 6 • Rechazados: 1\n• Rechazo frecuente: Planilla PILA no adjuntada\n\nTiempo promedio de validación: 2.5 días\n\n✅ Checklist de validación:\n1. Datos del contratista completos\n2. Actividades coherentes con obligaciones\n3. Evidencias fotográficas claras\n4. Guías de aprendizaje adjuntas\n5. Firma digital presente`;
  }

  if (m.includes('carga') || m.includes('trabajo')) {
    const max = inst.reduce((p, c) => p.aprendices > c.aprendices ? p : c);
    const min = inst.reduce((p, c) => p.aprendices < c.aprendices ? p : c);
    return `👥 ANÁLISIS DE CARGA DE TRABAJO\n\n${inst.sort((a, b) => b.aprendices - a.aprendices).map(i => `• ${i.nombre}: ${i.fichas} fichas, ${i.aprendices} aprendices`).join('\n')}\n\nMayor carga: ${max.nombre} (${max.aprendices} aprendices)\nMenor carga: ${min.nombre} (${min.aprendices} aprendices)\n\n⚠️ Diferencia de ${max.aprendices - min.aprendices} aprendices entre la mayor y menor carga.\n💡 Considerar redistribución si el rendimiento se ve afectado.`;
  }

  return `Entiendo tu consulta. Datos actuales:\n\n• ${totalInst} instructores activos\n• ${SISTEMA_DATA.informes.pendientes} informes pendientes\n• ${SISTEMA_DATA.informes.validados} informes validados\n\nPuedes preguntarme sobre:\n- Reporte de cumplimiento\n- Instructores con pendientes\n- Análisis de informes GC/GF\n- Carga de trabajo`;
}

export function AsistenteIACoordModule() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('stimi_coord_chat');
    if (saved) {
      try { setMessages(JSON.parse(saved)); } catch(e) {}
    } else {
      setMessages([{ rol: 'asistente', contenido: '¡Hola! Soy tu asistente virtual de coordinación STIMI. Puedo ayudarte con:\n\n• Análisis de informes y estadísticas\n• Identificación de instructores con pendientes\n• Generación de reportes y métricas\n• Validación de documentos\n• Análisis de cumplimiento\n\n¿En qué puedo asistirte hoy?', hora: new Date().toLocaleTimeString() }]);
    }
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = () => {
    if (!input.trim() || isTyping) return;
    const userMsg = { rol: 'usuario', contenido: input, hora: new Date().toLocaleTimeString() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const resp = { rol: 'asistente', contenido: processCommand(userMsg.contenido), hora: new Date().toLocaleTimeString() };
      const final = [...updated, resp];
      setMessages(final);
      localStorage.setItem('stimi_coord_chat', JSON.stringify(final));
      setIsTyping(false);
    }, 1000);
  };

  const clearChat = () => {
    if (window.confirm('¿Borrar historial?')) {
      const inicial = [{ rol: 'asistente', contenido: 'Historial limpiado. ¿En qué puedo ayudarte?', hora: new Date().toLocaleTimeString() }];
      setMessages(inicial);
      localStorage.removeItem('stimi_coord_chat');
    }
  };

  const exportChat = () => {
    const texto = messages.map(m => `[${m.hora}] ${m.rol === 'usuario' ? 'Tú' : 'Asistente'}:\n${m.contenido}`).join('\n\n---\n\n');
    const blob = new Blob([texto], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `chat_coord_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
  };

  return (
    <div className="ia-container">

      <div className="ia-header">
        <div>
          <h1><Bot size={28} /> Asistente de Inteligencia Artificial</h1>
          <p>Tu asistente virtual para coordinación académica</p>
        </div>
        <div className="ia-header-btns">
          <button className="btn-exportar" onClick={exportChat} disabled={messages.length <= 1}><Download size={14} /> Exportar</button>
          <button className="btn-limpiar-chat" onClick={clearChat} disabled={messages.length <= 1}><Trash2 size={14} /> Limpiar</button>
        </div>
      </div>

      <div className="sugerencias-card">
        <div className="sugerencias-header">
          <h2><Sparkles size={18} /> Sugerencias Rápidas</h2>
          <p>Haz clic en una sugerencia para comenzar</p>
        </div>
        <div className="sugerencias-grid">
          {SUGERENCIAS.map((s, i) => (
            <button key={i} className="btn-sugerencia" onClick={() => setInput(s.text)}>
              <s.icon size={20} color={s.color} style={{ flexShrink: 0 }} />
              <span>{s.text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="chat-card">
        <div className="chat-header">
          <div className="chat-avatar"><Bot size={22} color="#fff" /></div>
          <div className="chat-header-info">
            <h3>Asistente de Coordinación STIMI</h3>
            <div className="chat-status"><span className="status-dot"></span> En línea • {messages.length - 1} mensajes</div>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`msg-row ${msg.rol}`}>
              <div className={`msg-burbuja ${msg.rol}`}>
                {msg.rol === 'asistente' && (
                  <div className="msg-burbuja-header">
                    <div className="msg-burbuja-label"><Bot size={14} /> Asistente STIMI</div>
                    <button className="btn-copiar" onClick={() => navigator.clipboard.writeText(msg.contenido)}><Copy size={12} /></button>
                  </div>
                )}
                <div className="msg-contenido">{msg.contenido}</div>
                <div className={`msg-hora ${msg.rol}`}>{msg.hora}</div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="msg-row asistente">
              <div className="typing-burbuja">
                <Bot size={16} color="#6b7280" />
                <div className="typing-dots">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
                <span className="typing-texto">Analizando...</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="chat-input-area">
          <div className="chat-input-row">
            <textarea
              className="chat-textarea"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder="Escribe tu consulta... (Enter para enviar)"
              disabled={isTyping}
            />
            <button className="btn-enviar-msg" onClick={send} disabled={!input.trim() || isTyping}>
              <Send size={18} />
            </button>
          </div>
          <p className="chat-tip">💡 Tip: "Identifica instructores con informes pendientes"</p>
        </div>
      </div>

      <div className="ia-nota">
        <Lightbulb size={22} color="#2563eb" style={{ flexShrink: 0 }} />
        <div>
          <h4>Capacidades del asistente</h4>
          <p>Este asistente analiza datos del sistema en tiempo real y ofrece recomendaciones basadas en la normativa del SENA. Siempre revisa la información antes de tomar decisiones administrativas importantes.</p>
        </div>
      </div>

    </div>
  );
}