/* =========================================================
   DATOS DE LAS MEDICINAS (solo consulta, no se registra nada)
   Para cambiar algo, edita solo este archivo.
   - fotos: dentro de la carpeta medicinas/img/
   - momentos: ayunas | desayuno | almuerzo | cena | dormir
   ========================================================= */
window.MEDICINAS_DATOS = {
  persona: 'Mamá',

  momentos: [
    { id: 'ayunas',   nombre: 'En ayunas',            icono: '🌅', hora: '08:00' },
    { id: 'desayuno', nombre: 'Después del desayuno', icono: '☕', hora: '09:30' },
    { id: 'almuerzo', nombre: 'Después del almuerzo', icono: '🍽️', hora: '14:30' },
    { id: 'cena',     nombre: 'Después de la cena',   icono: '🌙', hora: '21:00' },
    { id: 'dormir',   nombre: 'Para dormir',          icono: '😴', hora: '23:00' }
  ],

  medicinas: [
    {
      nombre: 'Eutirox 25 mcg',
      paraQue: 'Tiroides',
      explicacion: 'Hormona del tiroides (levotiroxina). Tomar en ayunas, unos 30 minutos antes de desayunar.',
      cantidad: '1 pastilla',
      aspecto: 'Redonda, rosa clarito, con rayita',
      caja: 'eutirox-caja.jpg',
      pastilla: 'eutirox-pastilla.jpg',
      momentos: ['ayunas']
    },
    {
      nombre: 'Ácido acetilsalicílico 100 mg',
      paraQue: 'Circulación',
      explicacion: 'Evita que se formen coágulos. Tragar entera, sin partir.',
      cantidad: '1 pastilla',
      aspecto: 'Redonda y blanca',
      caja: 'acetilsalicilico-caja.jpg',
      pastilla: 'acetilsalicilico-pastilla.jpg',
      momentos: ['desayuno']
    },
    {
      nombre: 'Omeprazol 20 mg',
      paraQue: 'Estómago',
      explicacion: 'Protege el estómago (reflujo, ardor). Tragar entera, sin abrir. Va en bote.',
      cantidad: '1 cápsula',
      aspecto: 'Cápsula blanca y azul',
      caja: 'omeprazol-caja.jpg',
      pastilla: 'omeprazol-pastilla.jpg',
      momentos: ['desayuno']
    },
    {
      nombre: 'Anacaps Reactiv',
      paraQue: 'Pelo',
      explicacion: 'Complemento para la caída del pelo (vitaminas B3, B6, B8). Va en bote.',
      cantidad: '1 cápsula',
      aspecto: 'Cápsula transparente con polvo blanco',
      caja: 'anacaps-caja.jpg',
      pastilla: 'anacaps-pastilla.jpg',
      momentos: ['almuerzo']
    },
    {
      nombre: 'Atorvastatina 80 mg',
      paraQue: 'Colesterol',
      explicacion: 'Para bajar el colesterol.',
      cantidad: '1 pastilla',
      aspecto: 'Ovalada y blanca',
      caja: 'atorvastatina-caja.jpg',
      pastilla: 'atorvastatina-pastilla.jpg',
      momentos: ['cena']
    }
  ]
};
