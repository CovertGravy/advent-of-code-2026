import fileContent from "./input.txt?raw";

const lines = fileContent.split("\n").filter(Boolean);
console.log("Total lines:", lines.length);

/*
Maybe there's a faster way to find what they're looking for: identify the three most common IDs in the list. For example:

57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
In this list, the three most common IDs are 76, 57, and 43. Surely, these are the IDs for the gizmos, contraptions, and apparatuses! (Multiplying these IDs together gives 186276.)

Analyze your list of IDs. What do you get if you multiply together the three IDs which appear most often?
*/

export default function solution() {
  const lines = fileContent.split("\n").filter(Boolean);
  const map = new Map();
  for (let line of lines) {
    if (map.has(line)) {
      const currentCount = map.get(line);
      map.set(line, currentCount + 1);
    } else {
      map.set(line, 1);
    }
  }

  const sorted = Array.from(map).sort((a, b) => a[1] - b[1]);

  const [one, two, three] = sorted;
  return one[0] * two[0] * three[0];
}
