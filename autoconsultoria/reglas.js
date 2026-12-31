/* AutoconsultorIA v2 · Reglas deterministas de TRAMA. Las mismas respuestas dan siempre el mismo diseño. */

/* Costos de partida en soles, aprobados por Kevin Woodman el 31 dic 2026 */
const MESES = 18, HORA_MANT = 60, DIAS = 22;
const COSTOS = {
  reglas: { puesta: 5000, licencia: 150, mant: 2, consumo: 0,    rev: 1, vuelven: 5 },
  mixta:  { puesta: 7000, licencia: 250, mant: 3, consumo: 0.15, rev: 2, vuelven: 8 },
  ia:     { puesta: 8500, licencia: 300, mant: 4, consumo: 0.3,  rev: 3, vuelven: 10 }
};
/* 16,43 sueldos al año (gratificaciones, CTS y EsSalud, régimen general, aproximado) entre 2 160 horas efectivas */
const horaDeSueldo = s => s * 16.43 / 2160;

const AUTO = ['Automatización gobernada', 'US$ 700–2,500 + IGV', '3 a 6 semanas'];
/* Un diseño por problema.
   lee: lo que llega es texto libre, foto o audio, y una regla no puede leerlo
   e entrada · regla · ia (lee) · prop (propone) · per persona · reg registro · orden formato único cuando falta orden */
const PROBLEMAS = {
  whatsapp: { t: 'Responder mensajes de WhatsApp', lee: 1, serv: ['WhatsApp oficial con agente de IA', 'Integración US$ 700–2,500 + IGV · Agente US$ 1,200 + IGV', '2 a 4 semanas'],
    e: 'Llega un mensaje al WhatsApp de la empresa', ia: 'Entiende qué pide el cliente, aunque escriba con errores', prop: 'Redacta una respuesta para ese caso',
    regla: 'Responde precios, horarios y stock con su información aprobada', per: 'Atiende reclamos, descuentos y lo que no esté aprobado', reg: 'La conversación queda guardada y con responsable', orden: 'Una sola hoja con las respuestas aprobadas',
    hoy: ['El mensaje llega al celular de alguien', 'Espera a que esa persona lo vea', 'Pregunta el precio o el stock a otro', 'Responde de memoria y no queda registro'],
    casos: ['«¿A qué hora abren?»', '«Quiero lo mismo de la otra vez»', '«Llegó fallado, quiero mi dinero»'], lim: 'No ofrece descuentos ni precios fuera de la lista.' },
  cotizar: { t: 'Hacer cotizaciones', lee: 1, serv: AUTO,
    e: 'Un cliente pide una cotización', ia: 'Saca del mensaje el producto, la cantidad y la fecha', prop: 'Propone la cotización y explica por qué',
    regla: 'Arma la cotización con su lista de precios', per: 'Aprueba descuentos y pedidos fuera de lista', reg: 'Cotización numerada, con fecha de seguimiento', orden: 'Un solo formato y una sola lista de precios',
    hoy: ['El pedido llega por WhatsApp o correo', 'Alguien busca el último precio', 'La arma copiando una cotización anterior', 'La envía y nadie hace seguimiento'],
    casos: ['«50 cajas del producto A para el viernes»', '«Cotízame algo parecido al mes pasado»', '«Si me das 30 %, cierro hoy»'], lim: 'No envía precios que no estén en la lista vigente.' },
  cobrar: { t: 'Cobrar a clientes', serv: AUTO,
    e: 'Una factura está por vencer', ia: 'Entiende la respuesta: pagó, pide plazo o reclama', prop: 'Propone el mensaje según el historial del cliente',
    regla: 'Envía el recordatorio según los días que faltan o de atraso', per: 'Acuerda plazos y atiende reclamos', reg: 'Estado de cada deuda, al día', orden: 'Una sola lista de deudas, con fecha y responsable',
    hoy: ['Alguien revisa el Excel cuando se acuerda', 'Escribe a los clientes uno por uno', 'Anota las promesas de pago en su cuaderno', 'La deuda vence y recién ahí se nota'],
    casos: ['La factura vence en tres días', '«Ya pagué», pero el pago no aparece', '«¿Puedo pagar en tres partes?»'], lim: 'No negocia plazos ni usa un tono de amenaza.' },
  facturas: { t: 'Registrar facturas y comprobantes', lee: 1, serv: AUTO,
    e: 'Llega la factura por correo, foto o PDF', ia: 'Lee el RUC, la fecha, el monto y el detalle', prop: 'Propone a qué cuenta y proyecto corresponde',
    regla: 'La compara con la orden de compra y descarta repetidas', per: 'Revisa las diferencias y aprueba el pago', reg: 'Comprobante registrado, con su archivo', orden: 'Un solo correo para recibirlas y un solo Excel',
    hoy: ['La factura llega por tres vías distintas', 'Alguien la digita a mano', 'Pregunta si corresponde pagarla', 'Se archiva donde se pueda'],
    casos: ['Coincide con la orden de compra', 'La foto salió borrosa', 'El monto es mayor que lo pedido'], lim: 'No aprueba pagos.' },
  datos: { t: 'Pasar datos de un lado a otro', serv: AUTO,
    e: 'Entra un dato en un formulario, Excel o sistema', ia: 'Lee lo que llega escrito de distintas formas', prop: 'Propone cómo clasificar lo que no encaja',
    regla: 'Lo copia al otro sitio y revisa que esté completo', per: 'Corrige lo incompleto o repetido', reg: 'Qué se copió, cuándo y desde dónde', orden: 'Un solo Excel, con columnas fijas',
    hoy: ['Alguien recibe el dato', 'Lo digita en un Excel', 'Lo vuelve a digitar en otro sistema', 'Los dos no coinciden y hay que buscar el error'],
    casos: ['Un pedido con todos sus datos', 'Falta el RUC', 'El cliente ya existe con otro nombre'], lim: 'No borra registros.' },
  reportes: { t: 'Armar reportes', serv: AUTO,
    e: 'Llega el día del reporte', ia: 'Lee los comentarios de cada área', prop: 'Propone un resumen de lo que cambió',
    regla: 'Junta las cifras y las calcula siempre igual', per: 'Revisa lo que salió de lo normal y decide', reg: 'Reporte guardado, con la fuente de cada cifra', orden: 'Una sola plantilla y un responsable por cifra',
    hoy: ['Alguien pide los datos a cada área', 'Espera a que respondan', 'Copia, pega y corrige fórmulas', 'El reporte llega cuando ya se decidió'],
    casos: ['Una semana normal', 'Falta el dato de una tienda', 'Las ventas cayeron a la mitad'], lim: 'No inventa cifras.' },
  citas: { t: 'Agendar citas o visitas', serv: AUTO,
    e: 'Un cliente pide una cita', ia: 'Entiende el servicio y la fecha que pide', prop: 'Propone el horario según lo que necesita el cliente',
    regla: 'Ofrece los horarios libres y confirma', per: 'Resuelve cruces, urgencias y cambios de último minuto', reg: 'Agenda única, con recordatorio', orden: 'Una sola agenda compartida',
    hoy: ['El cliente escribe o llama', 'Alguien revisa la agenda y propone una hora', 'Van y vienen mensajes', 'Se cruzan dos citas o el cliente no llega'],
    casos: ['«El martes a las 10», y está libre', '«Dos servicios en una hora»', '«No llego», diez minutos antes'], lim: 'No mueve citas confirmadas sin avisar.' },
  otro: { t: 'Otra tarea', serv: AUTO,
    e: 'Llega una solicitud', ia: 'Lee la solicitud y saca los datos clave', prop: 'Propone cómo resolver ese caso',
    regla: 'Resuelve lo que cumple las condiciones acordadas', per: 'Decide lo dudoso y lo que se sale de lo acordado', reg: 'Qué se hizo, cuándo y quién lo aprobó', orden: 'Un solo formato para recibirla',
    hoy: ['La solicitud llega por cualquier vía', 'Espera a que alguien tenga tiempo', 'Se resuelve como cada quien sabe', 'No queda registro'],
    casos: ['Una solicitud completa', 'Una solicitud con datos que faltan', 'Una solicitud fuera de lo acordado'], lim: 'No actúa fuera de lo acordado.' }
};

/* 1. Qué tipo de diseño corresponde */
function tipo(s) {
  if (s.como === 'cadaquien' || s.donde === 'memoria') return 'orden';
  if (s.como === 'distinto') return 'ia';
  return PROBLEMAS[s.problema].lee || (s.problema === 'otro' && s.donde === 'whatsapp') ? 'mixta' : 'reglas';
}

/* 2. La cuenta: hoy contra el diseño */
function cuenta(s) {
  const hora = horaDeSueldo(s.sueldo), casos = s.dia * DIAS, hoyCaso = s.min / 60 * hora;
  const hoy = { mes: hoyCaso * casos, horas: casos * s.min / 60 };
  const t = tipo(s); if (t === 'orden') return { casos, hoy };
  const c = COSTOS[t], rev = Math.min(c.rev, s.min * .4) * (s.impacto === 'alto' ? 1.5 : 1);
  const variable = c.consumo + rev / 60 * hora + c.vuelven / 100 * hoyCaso;
  const fijo = c.licencia + c.puesta / MESES + c.mant * HORA_MANT;
  const nuevo = { mes: fijo + variable * casos, horas: casos * (rev + c.vuelven / 100 * s.min) / 60 + c.mant };
  const ahorro = hoy.mes - nuevo.mes;
  return { casos, hoy, nuevo, ahorro, c, desde: hoyCaso > variable ? Math.ceil(fijo / (hoyCaso - variable)) : null,
    recupera: ahorro > 0 ? c.puesta / (ahorro + c.puesta / MESES) : null };
}

/* 3. La respuesta */
function respuesta(s) {
  const t = tipo(s);
  if (t === 'orden') return 'orden';
  return cuenta(s).ahorro > 0 ? t : 'noconviene';
}

/* 4. El diseño: pasos y camino de cada caso. Si falta orden o no conviene, se propone la versión simple, sin sistema. */
function diseno(s) {
  const p = PROBLEMAS[s.problema], r = respuesta(s), f = r === 'orden' || r === 'noconviene' ? 'simple' : r;
  const N = { e: ['Entrada', p.e], orden: ['Formato único', p.orden], regla: ['Una regla', p.regla], ia: ['La IA lee', p.ia], prop: ['La IA propone', p.prop], reg: ['Registro', p.reg],
    per: [{ dueno: 'Usted decide', encargado: 'El encargado decide', nadie: 'Una persona decide' }[s.decide], f === 'simple' ? 'Resuelve cada caso con ese formato' : f === 'ia' || s.impacto === 'alto' ? p.per + '. Al inicio, confirma todos los casos' : p.per] };
  const orden = { simple: ['e', 'orden', 'per', 'reg'], reglas: ['e', 'regla', 'per', 'reg'], mixta: ['e', 'ia', 'regla', 'per', 'reg'], ia: ['e', 'regla', 'prop', 'per', 'reg'] }[f];
  const todos = f === 'simple' || f === 'ia' || s.impacto === 'alto';
  const caso = k => {
    const salta = [];
    if (k === 0 && !todos) salta.push('per');
    if (k === 2 && f === 'ia') salta.push('prop');
    const texto = f === 'simple' ? ['Va al formato único y se resuelve igual que los demás.', 'El formato muestra qué falta. Se pide antes de seguir.', 'Decide el responsable y anota por qué.'][k]
      : k === 0 ? (todos ? 'Sale preparado y una persona solo lo confirma.' : 'Se resuelve solo. Nadie tuvo que intervenir.')
      : k === 1 ? 'No está claro. El sistema no adivina: lo marca pendiente y se lo pasa a una persona.'
      : f === 'ia' ? 'La regla lo detiene antes de que llegue a la IA. Decide una persona.' : 'La regla lo detiene. Decide una persona, con toda la información a la vista.';
    return { t: p.casos[k], camino: orden.filter(x => !salta.includes(x)), texto };
  };
  const limites = [p.lim, f === 'simple' ? null : 'Si falta un dato, lo marca pendiente. Nunca lo inventa.', 'Todo queda registrado: qué se hizo y quién lo aprobó.',
    f === 'mixta' || f === 'ia' ? 'Tope de gasto mensual en IA y cuenta a nombre de la empresa.' : 'Cuentas a nombre de la empresa, no de una persona.',
    s.impacto === 'alto' ? 'Nada sale sin que una persona lo confirme.' : null].filter(Boolean);
  return { forma: f, pasos: orden.map(id => ({ id, quien: N[id][0], que: N[id][1] })), casos: [0, 1, 2].map(caso), limites, hoy: p.hoy };
}
