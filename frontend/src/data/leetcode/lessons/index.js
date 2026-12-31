import batch01 from "./batch01.js";
import batch02 from "./batch02.js";
import batch03 from "./batch03.js";

export const richLessons = Object.fromEntries([...batch01, ...batch02, ...batch03].map(lesson => [lesson.id, lesson]));
