const readings = [
    { name: "Monstera", moisture: 22 },
    { name: "Sansevieria", moisture: 15 },
    { name: "Pothos", moisture: 64 },
    { name: "Stargazer Lilies", moisture: 30 }, 
    { name: "Sunflowers", moisture: 48 },
    { name: "Cactus", moisture: 12 }
];

function needsWater(list) {
    return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));