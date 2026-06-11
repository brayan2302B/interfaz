import { useState, useEffect, useRef } from 'react';
import { Bot, Send, Lightbulb, FileText, Calendar, Users, Sparkles, Download, Trash2, Copy } from 'lucide-react';
import './AsistenteIAModule.css';

const INSTRUCTOR_DATA = {
  fichas: [
    { id: '2847563', nombre: 'Análisis y Desarrollo de Software', aprendices: 25, trimestre: 'III' },
    { id: '2847564', nombre: 'Gestión Administrativa', aprendices: 30, trimestre: 'II' },
    { id: '2847565', nombre: 'Desarrollo Web', aprendices: 22, trimestre: 'IV' },
  ],
  evidenciasPendientes: 2,
  aprendicesConSeguimiento: 3,
};

const SUGERENCIAS = [
  { icon: FileText, text: 'Ayúdame a redactar mi informe GC', color: '#2563eb' },
  { icon: Lightbulb, text: '¿Qué evidencias debo incluir este mes?', color: '#d97706' },
  { icon: Calendar, text: 'Genera una programación semanal', color: '#16a34a' },
  { icon: Users, text: 'Consejos para seguimiento de aprendices', color: '#7c3aed' },
];

function processCommand(msg) {
  const m = msg.toLowerCase();
  const totalAprendices = INSTRUCTOR_DATA.fichas.reduce((s, f) => s + f.aprendices, 0);

  if (m.includes('informe gc') || m.includes('gth-f-062') || m.includes('gestión contractual')) {
    return `📄 GUÍA PARA INFORME GC (GTH-F-062 V10)\n\n1. Datos Básicos:\n• Nombre completo del instructor\n• Cédula de ciudadanía\n• Fichas asignadas: ${INSTRUCTOR_DATA.fichas.map(f => f.id).join(', ')}\n\n2. Obligaciones Contractuales:\n• Número de obligación\n• Descripción de la actividad\n• Fecha de ejecución\n• Horas dedicadas\n• Resultados obtenidos\n\n3. Evidencias Requeridas:\n✓ Guías de aprendizaje\n✓ Listas de asistencia\n✓ Actas de reunión\n✓ Fotografías de actividades\n✓ Evaluaciones aplicadas\n\n💡 Recuerda incluir tu firma digital antes de enviar.`;
  }

  if (m.includes('informe gf') || m.includes('gestión financiera')) {
    return `💰 GUÍA PARA INFORME GF\n\n1. Información Personal:\n• Nombre completo\n• Cédula de ciudadanía\n• Número de contrato\n• Número SIIF\n\n2. Información Contractual:\n• Valor total del contrato\n• Período a liquidar\n• Deducciones aplicables\n• Valor neto a pagar\n\n3. Documentación Anexa:\n✓ Planilla PILA vigente\n✓ Certificado de cumplimiento\n✓ Acta de liquidación\n✓ Evidencias fotográficas\n\n⚠️ Verifica los cálculos antes de enviar.`;
  }

  if (m.includes('evidencias') || m.includes('documentos') || m.includes('qué debo')) {
    return `📋 EVIDENCIAS REQUERIDAS\n\n${INSTRUCTOR_DATA.fichas.map(f => `Ficha ${f.id} - ${f.nombre}:\n• Guía de aprendizaje trimestre ${f.trimestre}\n• Lista de asistencia actualizada\n• Registro de evaluaciones\n• Fotografías de actividades\n`).join('\n')}\nEvidencias Generales:\n• Actas de reunión\n• Plan de mejoramiento\n• Cronograma de actividades\n\nEstado: ${INSTRUCTOR_DATA.evidenciasPendientes} evidencias pendientes\nTotal aprendices: ${totalAprendices}`;
  }

  if (m.includes('programación') || m.includes('horario') || m.includes('semanal')) {
    return `📅 PROGRAMACIÓN SEMANAL\n\nLunes:\n• 8:00-12:00: ${INSTRUCTOR_DATA.fichas[0].nombre}\n• 14:00-16:00: Planeación\n\nMartes:\n• 8:00-12:00: ${INSTRUCTOR_DATA.fichas[1].nombre}\n• 14:00-18:00: Asesorías\n\nMiércoles:\n• 8:00-12:00: ${INSTRUCTOR_DATA.fichas[2].nombre}\n• 14:00-16:00: Retroalimentación\n\nJueves:\n• 9:00-11:00: Comité técnico\n• 14:00-18:00: Seguimiento\n\nViernes:\n• 8:00-12:00: Formación presencial\n• 14:00-16:00: Documentación\n\nTotal: 40 horas semanales`;
  }

  if (m.includes('seguimiento') || m.includes('aprendices')) {
    return `👥 SEGUIMIENTO A APRENDICES\n\nSituación actual:\n• Total aprendices: ${totalAprendices}\n• Con seguimiento especial: ${INSTRUCTOR_DATA.aprendicesConSeguimiento}\n\n1. Identificación temprana:\n• Monitorear asistencia semanalmente\n• Revisar avance en competencias\n• Detectar bajo desempeño\n\n2. Acciones correctivas:\n• Entrevista individual\n• Plan de mejoramiento personalizado\n• Seguimiento quincenal\n\n3. Documentación:\n• Acta de seguimiento\n• Compromisos del aprendiz\n• Evidencias de mejora`;
  }

  if (m.includes('redactar') || m.includes('obligación')) {
    return `✍️ EJEMPLO DE OBLIGACIÓN\n\nObligación N° 1: Formación Técnica\n\nDescripción:\n"Desarrollar proceso de formación técnica en competencias del programa Análisis y Desarrollo de Software, dirigido a 25 aprendices de la ficha 2847563, trimestre III."\n\nActividades:\n• Ejecución de guía de aprendizaje\n• Práctica de laboratorio\n• Evaluación mediante proyecto integrador\n• Retroalimentación individual\n\nHoras: 40 horas\nFecha: Del 01 al 30 de noviembre de 2025\n\nResultados:\n• 23 aprendices aprobaron\n• 2 en plan de mejoramiento\n• 95% asistencia`;
  }

  return `Entiendo tu consulta. Basándome en tu situación:\n\n• ${INSTRUCTOR_DATA.fichas.length} fichas asignadas\n• ${totalAprendices} aprendices en total\n• ${INSTRUCTOR_DATA.evidenciasPendientes} evidencias pendientes\n\n¿Podrías ser más específico? Puedo ayudarte con:\n- Informe GC o GF\n- Evidencias requeridas\n- Programación semanal\n- Seguimiento de aprendices\n- Redactar obligaciones`;
}

export function AsistenteIAModule() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('stimi_chat');
    if (saved) {
      try { setMessages(JSON.parse(saved)); } catch(e) {}
    } else {
      setMessages([{
        rol: 'asistente',
        contenido: '¡Hola! Soy tu asistente virtual STIMI. Puedo ayudarte con:\n\n• Generar contenido para informes GC y GF\n• Sugerencias para evidencias y documentación\n• Redactar obligaciones y actividades\n• Consejos para seguimiento de aprendices\n• Programación de actividades\n\n¿En qué puedo ayudarte hoy?',
        hora: new Date().toLocaleTimeString(),
      }]);
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim() || isTyping) return;
    const userMsg = { rol: 'usuario', contenido: input, hora: new Date().toLocaleTimeString() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const respuesta = { rol: 'asistente', contenido: processCommand(userMsg.contenido), hora: new Date().toLocaleTimeString() };
      const final = [...updated, respuesta];
      setMessages(final);
      localStorage.setItem('stimi_chat', JSON.stringify(final));
      setIsTyping(false);
    }, 1000);
  };

  const clearChat = () => {
    if (window.confirm('¿Borrar historial de conversación?')) {
      const inicial = [{ rol: 'asistente', contenido: 'Historial limpiado. ¿En qué puedo ayudarte?', hora: new Date().toLocaleTimeString() }];
      setMessages(inicial);
      localStorage.removeItem('stimi_chat');
    }
  };

  const exportChat = () => {
    const texto = messages.map(m => `[${m.hora}] ${m.rol === 'usuario' ? 'Tú' : 'Asistente'}:\n${m.contenido}`).join('\n\n---\n\n');
    const blob = new Blob([texto], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `chat_stimi_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
  };

  const copyMsg = (texto) => {
    navigator.clipboard.writeText(texto);
  };

  return (
    <div className="ia-container">

      <div className="ia-header">
        <div>
          <h1><Bot size={28} /> Asistente de Inteligencia Artificial</h1>
          <p>Tu ayudante virtual para tareas del SENA</p>
        </div>
        <div className="ia-header-btns">
          <button className="btn-exportar" onClick={exportChat} disabled={messages.length <= 1}>
            <Download size={14} /> Exportar
          </button>
          <button className="btn-limpiar-chat" onClick={clearChat} disabled={messages.length <= 1}>
            <Trash2 size={14} /> Limpiar
          </button>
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
            <h3>Asistente STIMI</h3>
            <div className="chat-status">
              <span className="status-dot"></span>
              En línea • {messages.length - 1} mensajes
            </div>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`msg-row ${msg.rol}`}>
              <div className={`msg-burbuja ${msg.rol}`}>
                {msg.rol === 'asistente' && (
                  <div className="msg-burbuja-header">
                    <div className="msg-burbuja-label"><Bot size={14} /> Asistente STIMI</div>
                    <button className="btn-copiar" onClick={() => copyMsg(msg.contenido)}><Copy size={12} /></button>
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
                <span className="typing-texto">Generando respuesta...</span>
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
              placeholder="Escribe tu mensaje... (Enter para enviar)"
              disabled={isTyping}
            />
            <button className="btn-enviar-msg" onClick={send} disabled={!input.trim() || isTyping}>
              <Send size={18} />
            </button>
          </div>
          <p className="chat-tip">💡 Tip: Sé específico. Ejemplo: "Ayúdame a redactar el informe GC"</p>
        </div>
      </div>

      <div className="ia-nota">
        <Lightbulb size={22} color="#2563eb" style={{ flexShrink: 0 }} />
        <div>
          <h4>Nota importante</h4>
          <p>Este asistente utiliza inteligencia artificial para ayudarte con tus tareas como instructor. Siempre verifica la información generada y consulta con coordinación en caso de dudas sobre procedimientos importantes.</p>
        </div>
      </div>

    </div>
  );
}