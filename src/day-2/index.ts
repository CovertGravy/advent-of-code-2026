import fileContent from "./input.txt?raw";

/*
The waypoints appear in a repeating pattern of six colors: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v). The robot starts at a red waypoint. So, the first few waypoints look like this:

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...
The robot has a program (your puzzle input) which tells it which color of waypoint to go to next. The robot always goes to the very next waypoint of the indicated color. So, if the robot were at a red waypoint, an instruction of o would cause it to travel a distance of 1 (to the waypoint directly in front of it), while an instruction of r would cause it to travel a distance of 6 before it found the next red waypoint.

For example, using ^ to mark the robot's current position, suppose the robot had a program of obbvb:

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
^ initial robot position

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
 ^ robot travels distance 1 to next orange waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
    ^ robot travels distance 3 to next blue waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
          ^ robot travels distance 6 to next blue waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
           ^ robot travels distance 1 to next violet waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
                ^ robot travels distance 5 to next blue waypoint
After these instructions, the robot has traveled a total distance of 16.

Here are a few more examples:

A robot with program roygbv would travel a total distance of 11.
A robot with program vbgyor would travel a total distance of 30.
A robot with program vvvvvv would travel a total distance of 35.
However, the robot's actual program is much longer. Starting at a red waypoint, what distance would the program cause the robot to travel?
*/

function getRearrangedProgram(original: string[]) {
  let newProgram: string[] = [];
  const maxOrder: string[] = ["r", "v", "b", "g", "y", "o"];
  for (const o of maxOrder) {
    const waypoints = original.filter((p) => p === o);
    newProgram = [...newProgram, ...waypoints];
  }
  return newProgram;
}

export default function solution() {
  try {
    const waypointMap: Record<string, number> = {
      r: 1,
      o: 2,
      y: 3,
      g: 4,
      b: 5,
      v: 6,
    };
    const length = Object.values(waypointMap).length;
    const program = Array.from(fileContent.trim());
    const rearrangedProgram = getRearrangedProgram(program);
    const initial = "r";
    let current = initial;
    let distance = 0;

    for (const w of rearrangedProgram) {
      let travel = 0;
      if (w !== current) {
        travel = waypointMap[w] - waypointMap[current];
        if (travel < 0) {
          travel = travel + length;
        }
      } else {
        travel = length;
      }
      distance += travel;
      console.log({ w, current, travel });
      current = w;
    }

    return distance;
  } catch (error) {
    console.log(error);
    return -1;
  }
}
