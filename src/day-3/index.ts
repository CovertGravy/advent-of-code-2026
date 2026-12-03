import fileContent from "./input.txt?raw";

export default function solution() {
  try {
    const points = fileContent
      .split("\n")
      .map((line, lineIndex) => {
        const trees = Array.from(line)
          .map((treeOrGround, treeIndex) => {
            const isTree = treeOrGround === "#";
            if (isTree) {
              return [lineIndex, treeIndex];
            } else {
              return null;
            }
          })
          .filter(Boolean);
        return trees;
      })
      .flat() as [number, number][];

    let squareCount = 0;

    const getForwardPointsInSameLine = (point: [number, number]) => {
      return points.filter((p) => p[0] === point[0] && p[1] > point[1]);
    };

    for (const point of points) {
      const forwardPointsInSameLine = getForwardPointsInSameLine(point);
      for (const fp of forwardPointsInSameLine) {
        const pointOne = point;
        const pointTwo = fp;
        const span = pointTwo[1] - pointOne[1];
        const x = pointOne[0] + span;
        const pointThree = points.filter((p) => p[0] === x && p[1] === pointOne[1]).flat();
        const pointFour = points.filter((p) => p[0] === x && p[1] === pointTwo[1]).flat();
        if (pointThree.length && pointFour.length) {
          console.table({ pointOne, pointTwo, pointThree, pointFour });
          squareCount += 1;
        }
      }
    }

    console.log({ squareCount });
    return squareCount;
  } catch (error) {
    console.log(error);
    return -1;
  }
}
