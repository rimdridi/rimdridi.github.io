{
  // décors du voyage dans le texte : la scène, puis la salle
  const rideau = x => [0, 1, 2, 3].map(i => `<path d="M${x + i * 34} 0h34V246q-17 12-34 0Z" fill="${i % 2 ? "#c22f3c" : "#d9414e"}"/>`).join("");
  DR.BG.scene = () => `<rect width="900" height="320" fill="#3a2a55"/><path d="M450 0L230 250H670Z" fill="#fff6d8" opacity=".55"><animate attributeName="opacity" values=".45;.7;.45" dur="4s" repeatCount="indefinite"/></path><rect y="244" width="900" height="76" fill="#b57b48"/><path d="M0 268H900M0 294H900" stroke="#96622f" stroke-width="3"/>${rideau(0)}${rideau(764)}<path d="M0 0H900V26${"q-37 26-75 0t-75 0".repeat(6)}Z" fill="#a82431"/>`;
  DR.BG.salle = () => `<rect width="900" height="320" fill="#5a4680"/>${[0, 1].map(r => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 50 + i * 114 + r * 40, y = 216 + r * 60; return `<g><path d="M${x - 34} ${y + 60}q0-44 34-44t34 44Z" fill="${["#3a86ff", "#2ec4a6", "#ff9f1c", "#ff70a6"][(i + r) % 4]}"/><circle cx="${x}" cy="${y}" r="20" fill="#f0c19c"/><path d="M${x - 20} ${y - 2}q0-20 20-20t20 20q-20-9-40 0Z" fill="${i % 3 ? "#2b2350" : "#7a4a22"}"/><path d="M${x - 7} ${y + 6}q7 7 14 0" stroke="#b03a48" stroke-width="2.500" fill="none"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="${1.2 + (i % 3) * .3}s" repeatCount="indefinite"/></g>`; }).join("")).join("")}`;
}
FR.theatre();
QR.reader();
