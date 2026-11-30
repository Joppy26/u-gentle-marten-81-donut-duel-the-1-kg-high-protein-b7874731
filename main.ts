import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `1 kg High-Protein Donuts

Dough: 1000 g strong flour, 11 g instant yeast, 90 g caster sugar, 12 g fine salt, 3 large eggs (150 g), 520 ml warm whole milk, 80 g soft butter.

Mix flour, yeast, sugar and salt. Add eggs and milk; rest 10 minutes so the strong flour hydrates, then knead 8 minutes until smooth. Beat in butter and knead 6 more minutes until elastic and stretchy. Cover and proof 60-90 minutes until doubled.

Roll 2 cm thick, cut 8 cm rings, proof 30-40 minutes until puffy. Fry at 175 C, 60-90 seconds a side, until deep golden. Drain on a wire rack.

Toppings: (1) vanilla glaze: 200 g icing sugar, 60 ml milk, 1 tsp vanilla; (2) cinnamon sugar: 150 g sugar, 2 tsp cinnamon, tossed warm.

Tips: keep oil at 175 C so donuts crisp, not soak; never over-proof or rings collapse; warm leftovers 10 seconds in the microwave to restore softness.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
