export type User = {
    id: string;
    name: string;
    surname: string;
    email: string;
    password: string;
    course: string;
    description?: string;
    img: string;
};

export type Subject = 'Fisica I' | 'Fisica II' | 'Matematica I' | 'Matematica II' | 'Chimica' | 'Algebra Lineare' | 'Statistica' | 'Analisi Matematica';
export type Note = {
    id: string;
    authorId: string;
    subject: Subject;
    title: string;
    content?: string;
    fileUrl: string;
};

export type Quiz = {
    id: string;
    authorId: string;
    title: string;
    description: string;
    questions: Question[]
};

export type Question = {
    id: string;
    quizId: string;
    text: string;
    answers: Answer[];
};

export type Answer = {
    id: string;
    questionId: string;
    text: string;
    isCorrect: boolean;
};

export type Review = {
    id: string;
    authorId: string;
    subject: "docente" | "corso" | "quiz";
    rating: number;
    comment?: string;
};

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