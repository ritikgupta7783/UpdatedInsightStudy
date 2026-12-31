import batch01 from "./batch01.js";
import batch02 from "./batch02.js";

export const richLessons = Object.fromEntries([...batch01, ...batch02].map(lesson => [lesson.id, lesson]));
