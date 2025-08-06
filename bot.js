const faq = [
  {
    keywords: ["inscripcion", "inscripciones", "cuando", "fechas"],
    answer:
      "📅 Las inscripciones para el ciclo 2025 y 2026 están abiertas. ¡Apresúrate, hay cupos limitados!",
  },
  {
    keywords: [
      "papelería",
      "documentos",
      "papeles",
      "requisitos",
      "qué necesito",
    ],
    answer:
      "🗂️ Debes presentar certificados de cursos aprobados del grado anterior, bien organizados.",
  },
  {
    keywords: ["proceso", "admisión", "cómo", "funciona", "inscribirse"],
    answer:
      "✅ Agenda una visita, entrega la papelería y realiza el pago de inscripción.",
  },
  {
    keywords: ["ubicación", "dónde", "dirección", "cómo llegar"],
    answer:
      "📍 Estamos en El Tejar, Chimaltenango. Frente al estadio municipal, 8ª Calle Lote 87, Zona 1.",
  },
  {
    keywords: ["contacto", "información", "teléfono", "correo", "whatsapp"],
    answer:
      "📞 Puedes contactarnos por WhatsApp al <a href='https://wa.me/50255730146' target='_blank'>+502 5573 0146</a> o en nuestro sitio oficial.",
  },
  {
    keywords: ["costos", "precio", "mensualidad", "pago"],
    answer:
      "💰 Para conocer los precios de inscripción y mensualidad, por favor contáctanos directamente por WhatsApp.",
  },
  {
    keywords: ["becas", "ayuda", "descuento"],
    answer:
      "🎓 Sí, ofrecemos becas limitadas. Consulta los requisitos enviándonos un mensaje por WhatsApp.",
  },
  {
    keywords: ["horario", "clases", "entrada", "salida"],
    answer:
      "🕒 El horario varía según el nivel educativo. Para detalles exactos, consúltanos directamente.",
  },
  {
    keywords: ["hola", "buenas", "que tal", "saludos"],
    answer:
      "👋 ¡Hola! ¿En qué puedo ayudarte hoy? Estoy aquí para responder tus preguntas.",
  },
  {
    keywords: ["horario", "clases", "entrada", "salida"],
    answer:
      "🕒 El horario varía según el nivel educativo. Para detalles exactos, consúltanos directamente.",
  },
  {
    keywords: [
      "carreras",
      "qué carreras",
      "ofrecen",
      "bachilleratos",
      "especialidades",
      "técnico",
    ],
    answer: `🎓 Ofrecemos las siguientes carreras técnicas:
      <ul>
        <li>Bachillerato en Ciencias y Letras con Orientación en Computación</li>
        <li>Bachillerato en Ciencias y Letras con Orientación en Diseño Gráfico</li>
        <li>Perito en Administración de Empresas</li>
        <li>Perito Contador con Orientación en Computación</li>
        <li>Perito en Mercadotecnia</li>
      </ul>
      Puedes solicitar más detalles por WhatsApp o visitarnos en el colegio.`,
  },
];

const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const toggleBtn = document.getElementById("chatToggle");
const chatContainer = document.getElementById("chatContainer");
const closeChat = document.getElementById("closeChat");

sendBtn.onclick = () => {
  const text = input.value.toLowerCase().trim();
  if (!text) return;

  chat.innerHTML += `<div class="user">${text}</div>`;

  let answered = false;
  for (const item of faq) {
    for (const kw of item.keywords) {
      if (text.includes(kw)) {
        chat.innerHTML += `<div class="bot">${item.answer}</div>`;
        answered = true;
        break;
      }
    }
    if (answered) break;
  }

  if (!answered) {
    chat.innerHTML += `
      <div class="bot">
        🤔 Lo siento, no tengo una respuesta para eso.<br>
        ¿Quieres contactar a un asesor? 
        <a href="https://wa.me/50255730146" target="_blank">Haz clic aquí para escribirnos por WhatsApp</a>
      </div>
    `;
  }

  chat.scrollTop = chat.scrollHeight;
  input.value = "";
};

toggleBtn.onclick = () => {
  chatContainer.classList.toggle("hidden");
};

closeChat.onclick = () => {
  chatContainer.classList.add("hidden");
};
