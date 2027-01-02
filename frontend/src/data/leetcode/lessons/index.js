import batch01 from "./batch01.js";
import batch02 from "./batch02.js";
import batch03 from "./batch03.js";
import batch04 from "./batch04.js";
import batch05 from "./batch05.js";
import p0068 from "./p0068.js";
import p0125 from "./p0125.js";
import p0392 from "./p0392.js";
import p0167 from "./p0167.js";
import p0011 from "./p0011.js";
import p0015 from "./p0015.js";
import p0209 from "./p0209.js";
import p0003 from "./p0003.js";
import p0030 from "./p0030.js";
import p0076 from "./p0076.js";
import p0036 from "./p0036.js";
import p0054 from "./p0054.js";

export const richLessons = Object.fromEntries([...batch01, ...batch02, ...batch03, ...batch04, ...batch05, ...p0068, ...p0125, ...p0392, ...p0167, ...p0011, ...p0015, ...p0209, ...p0003, ...p0030, ...p0076, ...p0036, ...p0054].map(lesson => [lesson.id, lesson]));
