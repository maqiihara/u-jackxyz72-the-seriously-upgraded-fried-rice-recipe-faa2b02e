import { writeFileSync, mkdirSync } from "node:fs";

const RECIPE = `SMOKY MISO-BUTTER FRIED RICE
RICE: 3 cups cold day-old jasmine rice. SAUCE: 1 tbsp white miso, 1 tbsp soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper. PROTEIN: 200g chicken thigh, diced. VEG: 1/2 cup peas, 1 carrot diced. EGG: 2, beaten. AROMATICS: 3 garlic cloves, 1 tbsp ginger, 3 spring onions, 1 tbsp butter.
1. Whisk sauce until miso dissolves. 2. Wok on high, oil smoking; fry chicken 3 min, remove. 3. Melt butter, fry garlic and ginger 30 sec, add rice; press flat, leave 2 min so the bottom crisps. 4. Push rice aside, scramble eggs 1 min, fold in. 5. Add sauce, chicken, peas, carrot; toss on high 2 min until grains glisten. 6. Off heat, fold in spring onions.
VARIATIONS: Kimchi + cheddar for a Korean melt; or top with a fried egg and chilli crisp.
TIPS: 1) Cold day-old rice only, warm rice clumps. 2) Never crowd the wok, grains must fry not steam. 3) Let rice sit still to char, that smoky crust is the upgrade.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars`);
