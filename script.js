
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";

// === Container ===
const container = document.createElement('div');
container.style.height = "100vh";
container.style.display = "flex";
container.style.flexDirection = "column";
container.style.alignItems = "center";
container.style.justifyContent = "center";
container.style.backgroundImage = "url('./assets/bg-img4.jpg')";
container.style.backgroundSize = "cover";
container.style.backgroundPosition = "center";
container.style.padding = "20px";
document.body.appendChild(container);

// === Title ===
const title = document.createElement('h1');
title.textContent = "Modal Project";
title.style.fontSize = "clamp(2rem, 5vw, 3rem)";
title.style.background = "rgba(173, 216, 230, 0.85)";
title.style.padding = "10px 25px";
title.style.borderRadius = "12px";
title.style.color = "#0a0a23";
title.style.textAlign = "center";
title.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
container.appendChild(title);

// === Open Button ===
const openBtn = document.createElement('button');
openBtn.textContent = "OPEN MODAL";
openBtn.style.marginTop = "20px";
openBtn.style.padding = "12px 25px";
openBtn.style.background = "#007bff";
openBtn.style.color = "white";
openBtn.style.border = "none";
openBtn.style.borderRadius = "6px";
openBtn.style.cursor = "pointer";
openBtn.style.fontWeight = "bold";
openBtn.style.fontSize = "1rem";
openBtn.style.transition = "0.3s";
openBtn.style.boxShadow = "0 3px 6px rgba(0,0,0,0.2)";
openBtn.onmouseover = () => openBtn.style.background = "#0056cc";
openBtn.onmouseout = () => openBtn.style.background = "#007bff";
container.appendChild(openBtn);

// === Modal Overlay ===
const modal = document.createElement('div');
modal.style.position = "fixed";
modal.style.top = "0";
modal.style.left = "0";
modal.style.width = "100%";
modal.style.height = "100%";
modal.style.background = "rgba(0, 0, 0, 0.5)";
modal.style.display = "none";
modal.style.justifyContent = "center";
modal.style.alignItems = "center";
modal.style.zIndex = "1000";
modal.style.padding = "20px";
document.body.appendChild(modal);

// === Modal Box ===
const modalBox = document.createElement('div');
modalBox.style.background = "white";
modalBox.style.padding = "clamp(20px, 5vw, 40px)";
modalBox.style.borderRadius = "10px";
modalBox.style.textAlign = "center";
modalBox.style.fontSize = "clamp(1rem, 2vw, 1.4rem)";
modalBox.style.fontWeight = "bold";
modalBox.style.color = "#0a0a23";
modalBox.style.position = "relative";
modalBox.style.maxWidth = "500px";
modalBox.style.width = "100%";
modalBox.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
modalBox.textContent = "Modal Content";
modal.appendChild(modalBox);

// === Close Button ===
const closeBtn = document.createElement('span');
closeBtn.textContent = "✖";
closeBtn.style.position = "absolute";
closeBtn.style.top = "10px";
closeBtn.style.right = "15px";
closeBtn.style.cursor = "pointer";
closeBtn.style.fontSize = "clamp(1.2rem, 3vw, 1.6rem)";
closeBtn.style.color = "#ff3333";
closeBtn.style.fontWeight = "bold";
closeBtn.style.transition = "0.3s";
closeBtn.onmouseover = () => closeBtn.style.color = "#cc0000";
closeBtn.onmouseout = () => closeBtn.style.color = "#ff3333";
modalBox.appendChild(closeBtn);

// === Button Events ===
openBtn.addEventListener('click', () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener('click', () => {
    modal.style.display = "none";
});

// === Close on Outside Click ===
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

