
import { DurationType } from '../types';

export interface KpopAccessCode {
    code: string;
    type: 'KPOP';
    duration: DurationType;
    clientName: string;
    createdAt: string;
    expiresAt: string;
    loginCount: number;
    status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
}

export interface KpopQuizResult {
    accessCode: string;
    clientName: string;
    timestamp: string;
    answers: any;
    recommendedIdolId: string;
}

export const saveKpopCode = (codeData: KpopAccessCode) => {
    try {
        const codes = getKpopCodes();
        localStorage.setItem('kpop_access_codes', JSON.stringify([codeData, ...codes]));
    } catch (e) {
        console.error("Error saving Kpop code", e);
    }
};

export const getKpopCodes = (): KpopAccessCode[] => {
    try {
        const stored = localStorage.getItem('kpop_access_codes');
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
};

export const saveQuizResult = (result: KpopQuizResult) => {
    try {
        const results = JSON.parse(localStorage.getItem('kpop_quiz_results') || '[]');
        localStorage.setItem('kpop_quiz_results', JSON.stringify([result, ...results]));
    } catch (e) {
        console.error("Error saving quiz result", e);
    }
};
