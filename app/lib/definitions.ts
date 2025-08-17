export type UserRaw = {
    id: string;
    name: string;
    surname: string;
    email: string;
    password: string;
    university: string;
    faculty: string;
    bio?: string;
    img: string;
    courses?: Subject[]; //Nel db diventa un array di text
    savedStudyrooms: string[]; //Array di id di studyrooms
    savedNotes: string[]; //Array di id di notes
    joinedAt: string;
};

export type User = {
    id: string;
    name: string;
    surname: string;
    email: string;
    password: string;
    university: string;
    faculty: string;
    bio?: string;
    img: string;
    courses?: Subject[]; //Nel db diventa un array di text
    savedStudyrooms: StudyRoom[];
    savedNotes: Note[];
    joinedAt: string;
};

export type Subject = 'Fisica I' 
    | 'Fisica II' 
    | 'Matematica I' 
    | 'Matematica II' 
    | 'Chimica' 
    | 'Algebra Lineare' 
    | 'Statistica' 
    | 'Analisi Matematica' 
    | 'Techweb';

export type NoteRaw = {
    id: string;
    authorId: string;
    title: string;
    subject: Subject;
    tags?: string[];
    interaction: number;
    fileurl: string;
    rating: number;
    date: string;
}

export type Note = {
    id: string;
    authorId: string;
    title: string;
    subject: Subject;
    tags?: string[];
    interaction: number;
    fileurl: string;
    rating?: number;
    reviews: Review[];
    date: string;
};

export type Quiz = {
    id: string;
    authorId: string;
    title: string;
    description: string;
    questions: Question[]
    reviews?: Review[];
};

export type QuizRaw = {
    id: string;
    authorId: string;
    title: string;
    description: string;
}

export type Question = {
    id: string;
    quizId: string;
    text: string;
    answers: Answer[];
};

export type QuestionRaw = {
    id: string;
    quizId: string;
    text: string;
}

export type Answer = {
    id: string;
    questionId: string;
    text: string;
    isCorrect: boolean;
};

export type Review = {
    id: string;
    title: string;
    noteId?: string;
    quizId?: string;
    studyroomId?: string,
    docente?: string;
    authorId: string;
    rating: number;
    comment?: string;
};

export type StudyRoomFeatures = {
    wifi: boolean;
    printers: boolean;
    tableQuality: number; // da 1 a 5
    chairQuality: number; // da 1 a 5
    outlets: boolean;
    quietness: number; // da 1 a 5
    capacity: string;
    closeToBars: boolean;
    closeToWC: boolean;
    vendingmachine: boolean
    AC: boolean;
    windows: boolean;
    pmr: boolean;
    whiteboard: boolean;
};

export type StudyRoomRaw = {
    id: string;
    authorId: string;
    name: string;
    location?: string;
    lat: number;
    lng: number;
    img?: string[];
    rating: number;
    features: StudyRoomFeatures;
}

export type StudyRoom = {
    id: string;
    name: string;
    description?: string;
    location: string;
    lat: number;
    lng: number;
    img?: string[];
    rating: number;
    reviews?: Review[];
    features: StudyRoomFeatures;
}

export type Studyroom = {
    id: string;
    name: string;
    description?: string;
    capacity: number;
    location: string;
    lat: number;
    lng: number;
    img: string[];
}

export type TutoringOffer = {
    id: string;
    tutorId: string;
    course: string;
    description?: string;
    avialability: string;
}

export type TutoringRequest = {
    id: string;
    offerId: string;
    studentId: string;
    description?: string;
    state: "attesa" | "accettata" | "rifiutata";
};