import solution from "./day-3";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <section id="center">${solution()}</section>
`;
