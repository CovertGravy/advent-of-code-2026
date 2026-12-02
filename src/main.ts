import solution from "./day-2";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <section id="center">${solution()}</section>
`;
