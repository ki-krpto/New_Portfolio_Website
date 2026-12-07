
const treeFiles = [
    "trees/tree1.txt",
    "trees/tree2.txt",
    "trees/tree3.txt",
    "trees/tree4.txt",
    "trees/tree5.txt",
    "trees/tree6.txt",
    "trees/tree7.txt",
];

// Load ASCII art from a text file
async function getTree(file) {
    const response = await fetch(file);

    if (!response.ok) {
        throw new Error(`Couldn't load ${file}: ${response.status}`);
    }

    return await response.text();
}

// Shuffle an array without changing the original
function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// Load randomized trees underneath Buttons & Friends
async function loadForest() {
    const forest = document.getElementById("forest");

    if (!forest) return;

    const shuffledTrees = shuffle(treeFiles).slice(0, 5);

    for (const file of shuffledTrees) {
        try {
            const art = await getTree(file);

            const tree = document.createElement("pre");
            tree.className = "ascii-tree zine-tree";
            tree.textContent = art;

            // Randomize size
            tree.style.fontSize = `${6 + Math.random() * 4}px`;

            forest.appendChild(tree);

        } catch (error) {
            console.error("Zine forest error:", error);
        }
    }
}

// Scatter randomized trees around the left/right and keep the trees at a min distance of each other
async function loadBackgroundForest() {
    const background = document.getElementById("background-forest");

    if (!background) return;

    background.innerHTML = "";

    const numberOfTrees = 35;
    const placedTrees = [];
    const minDistance = 12; // Minimum spacing in percentage

    for (let i = 0; i < numberOfTrees; i++) {
        try {
            const file = treeFiles[
                Math.floor(Math.random() * treeFiles.length)
            ];

            const art = await getTree(file);

            const tree = document.createElement("pre");
            tree.className = "background-tree";
            tree.textContent = art;

            const side = Math.random() < 0.5 ? "left" : "right";

            let x, y;
            let attempts = 0;
            let validPosition = false;

            while (attempts < 50 && !validPosition) {
                x = side === "left"
                    ? Math.random() * 15
                    : 85 + Math.random() * 15;

                y = Math.random() * 100;

                validPosition = placedTrees.every(position => {
                    const distance = Math.hypot(
                        x - position.x,
                        y - position.y
                    );

                    return distance >= minDistance;
                });

                attempts++;
            }

            if (!validPosition) continue;

            placedTrees.push({ x, y });

            tree.style.left = `${x}%`;
            tree.style.top = `${y}%`;

            const scale = 0.3 + Math.random() * 0.4;
            tree.style.transform = `scale(${scale})`;

            background.appendChild(tree);

        } catch (error) {
            console.error("Background forest error:", error);
        }
    }
}

// Initialize both forests
async function initializeForests() {
    await Promise.all([
        loadForest(),
        loadBackgroundForest()
    ]);
}

initializeForests();
