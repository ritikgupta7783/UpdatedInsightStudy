export function buildFrames(mode) {
  const nums = [1, 1, 2, 2, 3];
  const frames = [{ nums: [...nums], length: nums.length, pointers: {}, compared: [], written: -1, note: "Start with a sorted array. Equal values are next to each other.", action: "Start" }];

  if (mode === "brute") {
    let length = nums.length;
    let i = 0;
    while (i + 1 < length) {
      frames.push({ nums: [...nums], length, pointers: { i, next: i + 1 }, compared: [i, i + 1], written: -1, note: `Compare nums[${i}] = ${nums[i]} with nums[${i + 1}] = ${nums[i + 1]}.`, action: "Compare neighbors" });
      if (nums[i] === nums[i + 1]) {
        for (let j = i + 1; j + 1 < length; j++) {
          nums[j] = nums[j + 1];
          frames.push({ nums: [...nums], length, pointers: { i, shift: j }, compared: [j, j + 1], written: j, note: `Shift nums[${j + 1}] left into nums[${j}] to remove one repeated copy.`, action: "Shift left" });
        }
        length--;
        frames.push({ nums: [...nums], length, pointers: { i }, compared: [i], written: -1, note: "One duplicate is removed. Check this same index again in case another copy follows.", action: "Shorten active part" });
      } else {
        frames.push({ nums: [...nums], length, pointers: { i, next: i + 1 }, compared: [i, i + 1], written: -1, note: "The neighbors differ, so nums[i] is the last copy of this value. Move i forward.", action: "Keep unique value" });
        i++;
      }
    }
    frames.push({ nums: [...nums], length, pointers: {}, compared: [], written: -1, note: `Return ${length}. The active prefix contains one copy of each value.`, action: "Done" });
  } else {
    let write = 1;
    for (let read = 1; read < nums.length; read++) {
      const current = nums[read];
      const lastKept = nums[write - 1];
      if (current !== lastKept) {
        nums[write] = current;
        frames.push({ nums: [...nums], length: nums.length, pointers: { read, write, lastKept: write - 1 }, compared: [read, write - 1], written: write, note: `${current} differs from the last kept value ${lastKept}. Copy it to nums[${write}] and advance write.`, action: "Keep new value" });
        write++;
      } else {
        frames.push({ nums: [...nums], length: nums.length, pointers: { read, write, lastKept: write - 1 }, compared: [read, write - 1], written: -1, note: `${current} equals the last kept value ${lastKept}. It is a duplicate, so skip it.`, action: "Skip duplicate" });
      }
    }
    frames.push({ nums: [...nums], length: write, pointers: { read: "end", write }, compared: [], written: -1, note: `Return ${write}. The first ${write} positions contain the distinct values in sorted order.`, action: "Done" });
  }
  return frames;
}
