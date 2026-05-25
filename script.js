function openTab(tab) {
  // Remove classe ativa de todas as seções e botões
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => { 
    b.classList.remove('active'); 
    b.removeAttribute('aria-selected'); 
  });
  
  // Ativa a seção e o botão clicado
  document.getElementById('sec-' + tab).classList.add('active');
  const btn = document.getElementById('btn-' + tab);
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  
  // Rola suavemente até o topo do menu
  window.scrollTo({ top: document.querySelector('.nav-wrap').offsetTop - 10, behavior: 'smooth' });
}

function enviarWhatsApp() {
  // Captura os novos campos do formulário
  const nome    = document.getElementById('f-nome').value.trim() || 'Empreendedor';
  const tel     = document.getElementById('f-tel').value.trim();
  const nicho   = document.getElementById('f-nicho').value;
  const insta   = document.getElementById('f-insta').value.trim();
  const obs     = document.getElementById('f-obs').value.trim();

  // Monta a mensagem profissional
  let msg = `Olá! Gostaria de um orçamento para criação de uma Landing Page 🚀\n\n`;
  msg += `*Nome:* ${nome}\n`;
  if (tel) msg += `*Contato:* ${tel}\n`;
  msg += `*Tipo de Negócio:* ${nicho}\n`;
  if (insta) msg += `*Instagram:* ${insta}\n`;
  if (obs) msg += `*O que preciso:* ${obs}\n`;
  msg += `\nAguardo o retorno. Obrigado!`;

  // ⬇️ Substitua pelo SEU número de WhatsApp (código do país + DDD + número)
  const numero = '5548999203056';
  window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(msg), '_blank');
}

const i18n = {
  pt: {
    'hero-badge': 'Alto Desempenho · Garopaba, SC',
    'hero-title': 'Páginas que <em>Vendem</em>',
    'hero-sub': 'Transforme visitantes do Instagram em clientes diretos no seu WhatsApp.',
    'hero-cta': 'Quero minha página',
    'stat-responsive': 'Responsivo',
    'stat-fast': 'Entrega Expressa',
    'stat-cost': 'Mensalidades',
    'nav-vantagens': 'Vantagens',
    'nav-nichos': 'Principais clientes',
    'nav-orcamento': 'Orçamento',
    'vantagens-title': 'A solução ideal para <em>Negócios Locais</em>',
    'vantagens-sub': 'Pare de perder clientes que clicam no link da sua bio e desistem de comprar.',
    'feature1-title': 'Foco no Celular',
    'feature1-desc': '90% dos seus clientes usam o celular. Nossas páginas são desenhadas primeiro para telas pequenas, garantindo navegação perfeita.',
    'feature2-title': 'Carregamento a Jato',
    'feature2-desc': 'Sem sistemas pesados. Código limpo (HTML/CSS) que carrega instantaneamente, evitando que o cliente feche a página por lentidão.',
    'feature3-title': 'Direto pro WhatsApp',
    'feature3-desc': 'Botões de chamada para ação estratégicos que enviam o cliente já interessado direto para o seu WhatsApp, pronto para fechar negócio.',
    'feature4-title': 'Pagamento Único',
    'feature4-desc': 'Você não paga aluguel do seu próprio site. Cobramos um valor fixo pelo desenvolvimento e hospedamos sua página sem mensalidades abusivas.',
    'feature5-title': 'Otimizado para o Google',
    'feature5-desc': 'Estrutura pronta para ser encontrada nas buscas locais. Quando procurarem pelo seu serviço na cidade, você estará lá.',
    'feature6-title': 'Design Profissional',
    'feature6-desc': 'Visual moderno e atraente que valoriza sua marca e transmite confiança imediata para quem não conhece seu negócio.',
    'about-text': 'Nós desenvolvemos páginas exclusivas chamadas "Landing Pages". Diferente de um site tradicional cheio de menus que confundem o visitante, a Landing Page tem um único objetivo: guiar o cliente pela sua oferta, mostrar seus diferenciais e fazer com que ele clique no botão do WhatsApp para comprar. É a ferramenta número 1 para negócios locais que querem escalar vendas pelo Instagram sem depender de plataformas caras.',
    'wa-btn': 'Enviar pedido de orçamento pelo WhatsApp',
    'wa-note': 'Você será redirecionado ao WhatsApp com a mensagem preenchida. Resposta rápida.',
    'footer-text': '© 2026 <span>Maré Web</span> · Sites de Alta Conversão em Garopaba, SC',
    'nichos-title': 'Feito para a economia de <em>Garopaba</em>',
    'nichos-sub': 'Soluções sob medida para os setores que movimentam nossa região',
    'rest1-name': 'Pousadas e Aluguéis de Temporada',
    'rest1-desc': 'Fuja das taxas de 15% do Booking ou Airbnb. Uma página própria mostrando fotos dos quartos, comodidades e fechando reservas diretamente com o hóspede pelo WhatsApp.',
    'rest1-tag': 'Turismo',
    'rest2-name': 'Escolas de Surf e Esportes',
    'rest2-desc': 'Facilite o agendamento de aulas. Exiba os pacotes, horários, equipamentos inclusos e depoimentos de alunos que já aprenderam com você.',
    'rest2-tag': 'Esportes',
    'rest3-name': 'Cafeterias e Setor Gastronômico',
    'rest3-desc': 'Cardápio digital atraente, fotos dos pratos e informações claras sobre localização e horário de funcionamento, perfeito para o turista encontrar você.',
    'rest3-tag': 'Gastronomia',
    'rest4-name': 'Serviços e Profissionais Liberais',
    'rest4-desc': 'Corretores, advogados, clínicas ou marcenarias. Uma página que filtra curiosos e envia apenas contatos qualificados para o seu atendimento.',
    'rest4-tag': 'Negócios Locais',
    'orcamento-title': 'Solicite seu <em>Orçamento</em>',
    'orcamento-sub': 'Preencha os dados abaixo e entramos em contato com uma proposta alinhada ao seu negócio.',
    'form-title': 'Quero uma página de <em>alta conversão</em>',
    'form-sub': 'Seu novo site rápido e sem mensalidades está a um clique de distância.',
    'label-nome': 'Seu Nome',
    'label-tel': 'Seu WhatsApp',
    'label-nicho': 'Qual o seu tipo de negócio?',
    'label-insta': 'Link do Instagram (Opcional)',
    'label-obs': 'Descreva rapidamente o que você precisa',
    'placeholder-nome': 'Como podemos te chamar?',
    'placeholder-tel': '(48) 99999-0000',
    'placeholder-insta': '@seunegocio',
    'placeholder-obs': 'Ex: Quero uma página para mostrar as fotos da minha pousada e um botão pro cliente reservar direto comigo...',
    'option-turismo': 'Turismo / Pousada',
    'option-gastronomia': 'Gastronomia / Café',
    'option-surf': 'Escola de Surf / Esportes',
    'option-servicos': 'Serviços / Comércio Local',
    'option-outro': 'Outro'
  },
  en: {
    'hero-badge': 'High Performance · Garopaba, SC',
    'hero-title': 'Pages that <em>Sell</em>',
    'hero-sub': 'Turn Instagram visitors into direct WhatsApp customers.',
    'hero-cta': 'I want my page',
    'stat-responsive': 'Responsive',
    'stat-fast': 'Express Delivery',
    'stat-cost': 'No monthly fees',
    'nav-vantagens': 'Advantages',
    'nav-nichos': 'Main clients',
    'nav-orcamento': 'Quote',
    'vantagens-title': 'The ideal solution for <em>Local Businesses</em>',
    'vantagens-sub': 'Stop losing customers who click your bio link and give up.',
    'feature1-title': 'Mobile First',
    'feature1-desc': '90% of your customers use mobile. Our pages are designed for small screens first, ensuring flawless navigation.',
    'feature2-title': 'Lightning Fast',
    'feature2-desc': 'No heavy systems. Clean HTML/CSS code that loads instantly, preventing customers from closing the page due to slowness.',
    'feature3-title': 'Direct to WhatsApp',
    'feature3-desc': 'Strategic call-to-action buttons that send already interested customers directly to your WhatsApp, ready to close a deal.',
    'feature4-title': 'One-Time Payment',
    'feature4-desc': 'You do not pay rent for your own website. We charge a fixed price for development and host your page without abusive monthly fees.',
    'feature5-title': 'Google Optimized',
    'feature5-desc': 'Structure ready to be found in local searches. When people look for your service in town, you will be there.',
    'feature6-title': 'Professional Design',
    'feature6-desc': 'Modern and attractive visuals that value your brand and immediately build trust with new visitors.',
    'about-text': 'We create exclusive pages called "Landing Pages". Unlike a traditional website full of menus that confuse visitors, a Landing Page has a single goal: guide customers through your offer, show your advantages and make them click the WhatsApp button to buy. It is the number one tool for local businesses that want to scale sales through Instagram without relying on expensive platforms.',
    'wa-btn': 'Send quote request via WhatsApp',
    'wa-note': 'You will be redirected to WhatsApp with the filled message. Quick response.',
    'footer-text': '© 2026 <span>Maré Web</span> · High Conversion Sites in Garopaba, SC',
    'nichos-title': 'Built for the economy of <em>Garopaba</em>',
    'nichos-sub': 'Custom solutions for the industries that move our region',
    'rest1-name': 'Vacation Rentals and Guesthouses',
    'rest1-desc': 'Avoid Booking or Airbnb fees. Your own page shows room photos, amenities, and closes reservations directly with guests via WhatsApp.',
    'rest1-tag': 'Tourism',
    'rest2-name': 'Surf and Sports Schools',
    'rest2-desc': 'Make booking classes easy. Show packages, schedules, included equipment, and testimonials from students who already learned with you.',
    'rest2-tag': 'Sports',
    'rest3-name': 'Cafés and Restaurants',
    'rest3-desc': 'Attractive digital menus, dish photos, and clear hours/location information, perfect for tourists to find you.',
    'rest3-tag': 'Food',
    'rest4-name': 'Services and Professionals',
    'rest4-desc': 'Real estate agents, lawyers, clinics or carpenters. A page that filters curious visitors and sends only qualified leads to your service.',
    'rest4-tag': 'Local Business',
    'orcamento-title': 'Request your <em>Quote</em>',
    'orcamento-sub': 'Fill in the details below and we will contact you with a proposal aligned with your business.',
    'form-title': 'I want a <em>high-converting</em> page',
    'form-sub': 'Your new fast site without fees is one click away.',
    'label-nome': 'Your Name',
    'label-tel': 'Your WhatsApp',
    'label-nicho': 'What is your business type?',
    'label-insta': 'Instagram link (Optional)',
    'label-obs': 'Briefly describe what you need',
    'placeholder-nome': 'How can we call you?',
    'placeholder-tel': '+55 48 99999-0000',
    'placeholder-insta': '@yourbusiness',
    'placeholder-obs': 'Ex: I want a page to show photos of my guesthouse and a button for customers to book directly with me...',
    'option-turismo': 'Tourism / Vacation Rental',
    'option-gastronomia': 'Food / Café',
    'option-surf': 'Surf School / Sports',
    'option-servicos': 'Services / Local Business',
    'option-outro': 'Other'
  },
  es: {
    'hero-badge': 'Alto Rendimiento · Garopaba, SC',
    'hero-title': 'Páginas que <em>Venden</em>',
    'hero-sub': 'Convierte visitantes de Instagram en clientes directos en tu WhatsApp.',
    'hero-cta': 'Quiero mi página',
    'stat-responsive': 'Responsivo',
    'stat-fast': 'Entrega Exprés',
    'stat-cost': 'Sin mensualidades',
    'nav-vantagens': 'Ventajas',
    'nav-nichos': 'Clientes principales',
    'nav-orcamento': 'Presupuesto',
    'vantagens-title': 'La solución ideal para <em>Negocios Locales</em>',
    'vantagens-sub': 'Deja de perder clientes que hacen clic en tu bio y abandonan.',
    'feature1-title': 'Mobile First',
    'feature1-desc': 'El 90% de tus clientes usa el móvil. Nuestras páginas se diseñan primero para pantallas pequeñas, garantizando navegación perfecta.',
    'feature2-title': 'Carga Rápida',
    'feature2-desc': 'Sin sistemas pesados. Código limpio (HTML/CSS) que carga al instante y evita que el cliente cierre la página por lentitud.',
    'feature3-title': 'Directo a WhatsApp',
    'feature3-desc': 'Botones de llamada a la acción estratégicos que llevan al cliente ya interesado directamente a tu WhatsApp, listo para cerrar.',
    'feature4-title': 'Pago Único',
    'feature4-desc': 'No pagas alquiler por tu sitio. Cobrámos un valor fijo por el desarrollo y alojamos tu página sin mensualidades abusivas.',
    'feature5-title': 'Optimizado para Google',
    'feature5-desc': 'Estructura lista para ser encontrada en búsquedas locales. Cuando busquen tu servicio en la ciudad, estarás ahí.',
    'feature6-title': 'Diseño Profesional',
    'feature6-desc': 'Visual moderno y atractivo que realza tu marca y transmite confianza inmediata a nuevos visitantes.',
    'about-text': 'Desarrollamos páginas exclusivas llamadas "Landing Pages". A diferencia de un sitio tradicional lleno de menús que confunden al visitante, una Landing Page tiene un único objetivo: guiar al cliente por tu oferta, mostrar tus diferenciales y hacer que haga clic en el botón de WhatsApp para comprar. Es la herramienta número 1 para negocios locales que quieren escalar ventas por Instagram sin depender de plataformas caras.',
    'wa-btn': 'Enviar solicitud de presupuesto por WhatsApp',
    'wa-note': 'Serás redirigido a WhatsApp con el mensaje completo. Respuesta rápida.',
    'footer-text': '© 2026 <span>Maré Web</span> · Sitios de Alta Conversión en Garopaba, SC',
    'nichos-title': 'Hecho para la economía de <em>Garopaba</em>',
    'nichos-sub': 'Soluciones a medida para los sectores que mueven nuestra región',
    'rest1-name': 'Pousadas y Alquileres Temporarios',
    'rest1-desc': 'Evita las comisiones de Booking o Airbnb. Una página propia que muestra fotos de las habitaciones, comodidades y cierra reservas directamente con el huésped por WhatsApp.',
    'rest1-tag': 'Turismo',
    'rest2-name': 'Escuelas de Surf y Deportes',
    'rest2-desc': 'Facilita la reserva de clases. Muestra paquetes, horarios, equipos incluidos y testimonios de alumnos que ya aprendieron contigo.',
    'rest2-tag': 'Deportes',
    'rest3-name': 'Cafeterías y Gastronomía',
    'rest3-desc': 'Menú digital atractivo, fotos de los platos e información clara sobre ubicación y horario, perfecto para que el turista te encuentre.',
    'rest3-tag': 'Gastronomía',
    'rest4-name': 'Servicios y Profesionales',
    'rest4-desc': 'Corredores, abogados, clínicas o carpinteros. Una página que filtra curiosos y envía solo contactos calificados a tu atención.',
    'rest4-tag': 'Negocio Local',
    'orcamento-title': 'Solicita tu <em>Presupuesto</em>',
    'orcamento-sub': 'Completa los datos a continuación y te contactamos con una propuesta alineada a tu negocio.',
    'form-title': 'Quiero una página de <em>alta conversión</em>',
    'form-sub': 'Tu nuevo sitio rápido y sin mensualidades está a un clic de distancia.',
    'label-nome': 'Tu Nombre',
    'label-tel': 'Tu WhatsApp',
    'label-nicho': '¿Cuál es tu tipo de negocio?',
    'label-insta': 'Link de Instagram (Opcional)',
    'label-obs': 'Describe brevemente lo que necesitas',
    'placeholder-nome': '¿Cómo podemos llamarte?',
    'placeholder-tel': '+55 48 99999-0000',
    'placeholder-insta': '@tunegocio',
    'placeholder-obs': 'Ej: Quiero una página para mostrar fotos de mi guesthouse y un botón para que el cliente reserve directamente conmigo...',
    'option-turismo': 'Turismo / Alquiler Temporario',
    'option-gastronomia': 'Gastronomía / Café',
    'option-surf': 'Escuela de Surf / Deportes',
    'option-servicos': 'Servicios / Negocio Local',
    'option-outro': 'Otro'
  }
};

function switchLanguage(lang) {
  if (!i18n[lang]) lang = 'pt';
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key && i18n[lang][key] !== undefined) el.textContent = i18n[lang][key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (key && i18n[lang][key] !== undefined) el.innerHTML = i18n[lang][key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (key && i18n[lang][key] !== undefined) el.placeholder = i18n[lang][key];
  });

  document.querySelectorAll('[data-i18n-option]').forEach(el => {
    const key = el.dataset.i18nOption;
    if (key && i18n[lang][key] !== undefined) el.textContent = i18n[lang][key];
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `lang-${lang}`);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  switchLanguage(localStorage.getItem('lang') || 'pt');
});
