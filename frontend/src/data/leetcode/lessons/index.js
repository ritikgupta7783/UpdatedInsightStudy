import batch01 from "./batch01.js";

export const richLessons = Object.fromEntries([...batch01].map(lesson => [lesson.id, lesson]));
