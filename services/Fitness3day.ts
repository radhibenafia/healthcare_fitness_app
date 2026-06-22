import axios from "axios";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";

const API_KEY = "pzs2V+I6JBHSOQ8d5n9p8A==TXYbvgWps1VCnZZQ";

/* ================= GENERATE PROGRAM ================= */
export const generate3DaysProgram = async () => {
    try {
        const chest = await axios.get(
            `https://api.api-ninjas.com/v1/exercises?muscle=abdominals`,
            { headers: { "X-Api-Key": API_KEY } }
        );

        const triceps = await axios.get(
            `https://api.api-ninjas.com/v1/exercises?muscle=triceps`,
            { headers: { "X-Api-Key": API_KEY } }
        );

        const biceps = await axios.get(
            `https://api.api-ninjas.com/v1/exercises?muscle=biceps`,
            { headers: { "X-Api-Key": API_KEY } }
        );

        const lowerBack = await axios.get(
            `https://api.api-ninjas.com/v1/exercises?muscle=triceps`,
            { headers: { "X-Api-Key": API_KEY } }
        );

        return [
            {
                day: "Day 1",
                exercises: [
                    ...chest.data.slice(0, 2),
                    ...triceps.data.slice(0, 2),
                ],
            },
            {
                day: "Day 2",
                exercises: [
                    ...chest.data.slice(2, 4),
                    ...biceps.data.slice(0, 2),
                ],
            },
            {
                day: "Day 3",
                exercises: lowerBack.data.slice(0, 4),
            },
        ];
    } catch (error) {
        throw error;
    }
};

/* ================= SAVE PROGRAM ================= */
export const saveProgram = async (email: string, exercises: any[]) => {
    const programData = {
        day1: exercises[0]?.exercises.map(
            (ex: any) => `${ex.name} - ${ex.instructions}`
        ),
        day2: exercises[1]?.exercises.map(
            (ex: any) => `${ex.name} - ${ex.instructions}`
        ),
        day3: exercises[2]?.exercises.map(
            (ex: any) => `${ex.name} - ${ex.instructions}`
        ),
    };

    await setDoc(doc(db, "Fitness", email), programData);
};

/* ================= LOAD PROGRAM ================= */
export const loadProgram = async (email: string) => {
    const docRef = doc(db, "Fitness", email);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        return null;
    }

    const data = docSnap.data();

    return [
        { day: "Day 1", exercises: data.day1 || [] },
        { day: "Day 2", exercises: data.day2 || [] },
        { day: "Day 3", exercises: data.day3 || [] },
    ];
};
export const getExerciseImage = async (exerciseName: string) => {
    try {
        const docRef = doc(db, "Gymscreen", exerciseName);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return null;
        }

        return docSnap.data().url || null;
    } catch {
        return null;
    }
};