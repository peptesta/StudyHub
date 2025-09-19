export const users = [
  {
    id: '1d9f0a98-b48b-4fc1-b7a2-4a073e22a999',
    name: 'Luca',
    surname: 'Rossi',
    email: 'luca.rossi@studenti.unina.it',
    password: 'password123',
    university: 'Università di Napoli',
    faculty: 'Ingegneria Informatica',
    bio: 'Appassionato di algoritmi e sicurezza informatica.',
    img: '/user/no_img.png',
    courses: [
      "Fisica I",
      "Fisica II",
    ],
    savedStudyrooms: [],
    savedNotes: []
  },
  {
    id: '2a1f8b2e-02d0-4a70-a9f0-b9cd567c1234',
    name: 'Giulia',
    surname: 'Verdi',
    email: 'giulia.verdi@studenti.unina.it',
    password: 'ciao1234',
    university: 'Università di Milano',
    faculty: 'Matematica',
    bio: 'Interessata alla didattica e all’insegnamento.',
    img: '/users/giulia-verdi.png',
    courses: [
      "Matematica I",
      "Matematica II",
    ],
  },
];

export const notes = [
  {
    id: '34e67adf-a113-41f2-b19e-9e1d114ee91e',
    authorId: users[0].id,
    title: 'Fondamenti di Informatica',
    subject: 'Fisica I',
    tags: [
      'Appunti',
      'Discorsivo',
      'Scritti durante il corso',
      'Contiene esercizi'
    ],
    interaction: 9,
    fileurl: '/files/fondamenti-informatica.pdf',
    rating: 2.3,
    date: "2025-08-16T12:34:56.789+00:00"
  },
];

export const quizzes = [
  {
    id: '7de5b0df-640b-4ac9-89e4-c2b4c9b70552',
    authorId: users[1].id,
    title: 'Quiz Algebra Lineare',
    description: 'Quiz di riepilogo su matrici e determinanti.',
  },
];

export const questions = [
  {
    id: '3fae5fd2-4051-4453-9e83-bb2ea7fa9871',
    quizId: quizzes[0].id,
    text: 'Qual è il determinante della matrice identità 3x3?',
  },
];

export const answers = [
  {
    id: '90b10d94-0bd6-41e0-9985-3a6d3c79cdef',
    questionId: questions[0].id,
    text: '1',
    correct: true,
  },
  {
    id: 'a122705b-e9c6-4f36-bd3c-4bb2f7f45b3e',
    questionId: questions[0].id,
    text: '0',
    correct: false,
  },
];

export const reviews = [
  {
    id: 'f3c16b83-7920-4f5f-a8f9-2f24c6c6f403',
    noteId: notes[0].id,
    authorId: users[0].id,
    rating: 5,
    comment: 'Molto chiaro nelle spiegazioni e disponibile durante gli orari di ricevimento.',
  },
];

export const studyrooms = [
  {
    id: 'c1d2e3f4-5678-90ab-cdef-1234567890ab',
    authorId: users[1].id,
    name: 'Sala Studio A',
    location: 'Piano Terra, Edificio Centrale',
    lat: 40.851774,
    lng: 14.268124,
    img: [
      'https://ppgeuqehwcstafhrtoul.supabase.co/storage/v1/object/public/studyrooms/images.jpeg',
      'https://ppgeuqehwcstafhrtoul.supabase.co/storage/v1/object/public/studyrooms/studentiarchitetturafornovecchio.jpg',
    ],
    rating: 3.2,
    features: {
      "wifi": true,
      "printers": true,
      "tableQuality": 5,
      "chairQuality": 5,
      "outlets": true,
      "quietness": 4,
      "capacity": '10',
      "closeToBars": true,
      "closeToWC": true,
      "AC": true,
      "windows": false,
      "pmr": true,
      "whiteboard": false,
      "vendingmachine": true
    },
    date: '2025-04-01',
  },
  {
    id: 'd2e3f4c5-6789-01ab-cdef-2345678901bc',
    authorId: users[0].id,
    name: 'Sala Studio B',
    location: 'Primo Piano, Edificio B',
    lat: 40.852774,
    lng: 14.269124,
    img: [
      '/studyrooms/sala-studio-b-1.jpg',
      '/studyrooms/sala-studio-b-2.jpg',
    ],
    rating: 1.5,
    features: {
      "wifi": true,
      "printers": true,
      "tableQuality": 5,
      "chairQuality": 5,
      "outlets": true,
      "quietness": 4,
      "capacity": '50+',
      "closeToBars": true,
      "closeToWC": true,
      "AC": true,
      "windows": false,
      "pmr": true,
      "whiteboard": false,
      "vendingmachine": true
    },
    date: '2025-04-02',
  },
  {
    id:  'c5a0d62a-1234-4f67-bd93-0ef7d1a3142b',
    authorId: users[0].id,
    name: 'Sala Studio Milano Centrale',
    location: 'Piano 1, Via Vittor Pisani, Milano',
    lat: 45.484848,
    lng: 9.204348,
    img: [
      '/studyrooms/sala-studio-milano-1.jpg',
      '/studyrooms/sala-studio-milano-2.jpg',
    ],
    rating: 2.2,
    features: {
      "wifi": true,
      "printers": true,
      "tableQuality": 5,
      "chairQuality": 5,
      "outlets": true,
      "quietness": 4,
      "capacity": '30',
      "closeToBars": true,
      "closeToWC": true,
      "AC": true,
      "windows": false,
      "pmr": true,
      "whiteboard": false,
      "vendingmachine": true
    },
    date: '2025-05-01',
  },
  {
    id:  'c5a0d62a-1214-4f67-bd93-0ef7d1a3142b',
    authorId: users[1].id,
    name: 'Sala Studio Roma Termini',
    location: 'Piano 2, Via Giovanni Giolitti, Roma',
    lat: 41.900932,
    lng: 12.500330,
    img: [
      '/studyrooms/sala-studio-roma-1.jpg',
      '/studyrooms/sala-studio-roma-2.jpg',
    ],
    rating: 4.5,
    features: {
      "wifi": true,
      "printers": true,
      "tableQuality": 5,
      "chairQuality": 5,
      "outlets": true,
      "quietness": 4,
      "capacity": '50+',
      "closeToBars": true,
      "closeToWC": true,
      "AC": true,
      "windows": false,
      "pmr": true,
      "whiteboard": false,
      "vendingmachine": true
    },
    date: '2025-05-02',
  },
];

export const savedRooms = [
  {
    userId: users[0].id,
    studyroomId: studyrooms[0].id
  },
    {
    userId: users[1].id,
    studyroomId: studyrooms[3].id
  },
]

export const reviewsStudyroom = [
  {
    id: 'f3c16c83-7920-4f5f-a8f9-2f24c6c6f403',
    studyroomId: studyrooms[0].id,
    authorId: users[0].id,
    rating: 5,
    comment: "Bell'aula studio!"
  }
]

export const tutoringOffers = [
  {
    id: 'b0cb69fe-c7d3-4b9b-96ff-807bb16299e0',
    tutorId: users[1].id,
    course: 'Analisi Matematica 1',
    description: 'Ripetizioni per superare l’orale e scritti con esercizi svolti insieme.',
    availability: 'Lun-Mer-Ven pomeriggio',
  },
];

export const tutoringRequests = [
  {
    id: 'dd208dc5-95d1-4c6a-b8b8-1ad1d7388a64',
    offerId: tutoringOffers[0].id,
    studentId: users[0].id,
    description: 'Cerco aiuto specifico per il teorema di Lagrange.',
  },
];
