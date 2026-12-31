import batch01 from "./batch01.js";
import batch02 from "./batch02.js";
import batch03 from "./batch03.js";
import batch04 from "./batch04.js";

export const richLessons = Object.fromEntries([...batch01, ...batch02, ...batch03, ...batch04].map(lesson => [lesson.id, lesson]));
