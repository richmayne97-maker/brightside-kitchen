import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PrintButton from "./PrintButton";

const recipes = [
  {
    number: "01",
    name: "Ghana-Style Party Jollof",
    note: "A rich tomato-pepper base, gently smoked depth and separate, flavourful grains.",
    time: "PREP 25 MIN · COOK 50–65 MIN · SERVES 6",
    ingredients: [
      "3 cups long-grain parboiled rice, rinsed until the water runs mostly clear",
      "5 medium ripe tomatoes, roughly chopped",
      "1 large red bell pepper, deseeded and chopped",
      "1–2 hot peppers, to taste",
      "2 medium onions, 1 roughly chopped and 1 thinly sliced",
      "⅓ cup neutral cooking oil",
      "2 tablespoons tomato paste",
      "2 cups chicken or vegetable stock, plus a little extra if needed",
      "2 teaspoons curry powder",
      "1 teaspoon dried thyme",
      "1 teaspoon smoked paprika",
      "1 bay leaf",
      "1 teaspoon grated fresh ginger",
      "Salt and black pepper, to taste"
    ],
    method: [
      "Blend the tomatoes, bell pepper, hot pepper and roughly chopped onion until smooth. Pour into a saucepan and simmer for 12–15 minutes to reduce excess water.",
      "Heat the oil in a heavy, wide pot over medium heat. Add the sliced onion and cook until softened. Stir in the tomato paste and fry for 3–4 minutes, stirring often, until it darkens slightly and smells rich rather than raw.",
      "Add the reduced pepper blend. Season with curry powder, thyme, paprika, ginger, bay leaf, salt and black pepper. Simmer uncovered for 12–18 minutes, stirring regularly, until the sauce thickens and a little oil begins to show around the edges.",
      "Stir in the rinsed rice until every grain is coated. Add 2 cups of warm stock and mix once. The liquid should come close to the level of the rice without drowning it; add a splash more only if needed.",
      "Cover the pot tightly. If the lid is not snug, place foil between the pot and lid. Cook on the lowest heat for 25 minutes. Check, gently turn the rice from the bottom, and add a little warm stock if the grains are still firm and the pot is dry.",
      "Cover and cook for another 10–20 minutes, checking every 5 minutes near the end. When tender, turn off the heat and leave covered for 10 minutes. Fluff gently with a fork."
    ],
    finish: "Serve with kelewele, grilled chicken, fried plantain or a crisp salad. For a gentle smoky finish, allow a few minutes of very light catching at the bottom only if you are confident with your pot and heat; never leave it unattended."
  },
  {
    number: "02",
    name: "Nigerian-Inspired Party Jollof",
    note: "A bold, deeply seasoned party-style pot with a concentrated pepper base.",
    time: "PREP 25 MIN · COOK 50–65 MIN · SERVES 6",
    ingredients: [
      "3 cups long-grain parboiled rice, rinsed and drained",
      "4 plum tomatoes",
      "2 red bell peppers",
      "1–2 scotch bonnet peppers, adjusted to taste",
      "2 onions",
      "⅓ cup neutral cooking oil",
      "3 tablespoons tomato paste",
      "2½ cups chicken stock, approximately",
      "1 teaspoon dried thyme",
      "2 teaspoons curry powder",
      "1 teaspoon smoked paprika",
      "1 bay leaf",
      "1 teaspoon garlic powder",
      "Salt and black pepper, to taste"
    ],
    method: [
      "Blend the tomatoes, bell peppers, hot pepper and one onion until smooth. Simmer the mixture for 15–20 minutes until reduced and no longer watery.",
      "Warm the oil in a heavy pot. Finely slice the remaining onion and cook until soft. Add tomato paste and fry for 3–5 minutes, stirring so it does not burn.",
      "Add the reduced pepper mixture. Season with thyme, curry powder, paprika, garlic powder, bay leaf, salt and pepper. Cook for 15–20 minutes, stirring often, until thick, glossy and concentrated.",
      "Add the rinsed rice and stir thoroughly to coat. Pour in enough warm stock to reach just around the level of the rice. Start with less; you can add a little more during cooking.",
      "Cover tightly and cook over low heat for 25 minutes. Gently turn the rice, scraping the bottom carefully, then cover again. Continue cooking for 10–20 minutes until the grains are tender.",
      "Rest off the heat, covered, for 10 minutes. Remove the bay leaf and fluff gently. Taste and adjust salt."
    ],
    finish: "Pair with grilled or fried chicken, fried plantain, coleslaw or a fresh tomato-and-onion salad. The pepper blend and heat level are adjustable; build the chilli gradually."
  },
  {
    number: "03",
    name: "Easy Weeknight Jollof",
    note: "A smaller, practical pot for busy evenings without losing the familiar jollof character.",
    time: "PREP 15 MIN · COOK 35–45 MIN · SERVES 3–4",
    ingredients: [
      "2 cups long-grain parboiled rice, rinsed",
      "1½ cups passata or blended tomatoes",
      "1 red bell pepper, blended",
      "½–1 hot pepper, optional",
      "1 small onion, finely chopped",
      "2 tablespoons neutral cooking oil",
      "1 tablespoon tomato paste",
      "1½ cups warm stock, plus extra as needed",
      "1 teaspoon curry powder",
      "½ teaspoon dried thyme",
      "½ teaspoon smoked paprika",
      "Salt and black pepper, to taste"
    ],
    method: [
      "Heat the oil in a medium pot. Cook the chopped onion for 3 minutes, then stir in the tomato paste and cook for another 2 minutes.",
      "Add the passata, blended bell pepper and optional hot pepper. Season with curry powder, thyme, paprika, salt and black pepper.",
      "Simmer the sauce for 8–10 minutes until thickened and the raw tomato aroma has mellowed.",
      "Stir in the rinsed rice. Add the warm stock; the liquid should sit around the level of the rice. Mix once, then cover tightly.",
      "Cook on low heat for 20 minutes. Check and gently turn the rice. Add a splash of stock if it is dry but still firm, then cover and cook for another 10–15 minutes.",
      "Rest covered for 5–10 minutes, then fluff and serve."
    ],
    finish: "Make it a complete meal with leftover roast chicken, quick sautéed vegetables or a fried egg. Refrigerate leftovers promptly in a shallow container."
  }
  ,
  {
    number: "04",
    name: "Senegalese Ceebu Jën (Thieboudienne)",
    note: "Senegal’s celebrated fish-and-rice dish, often discussed alongside the wider jollof tradition. It has its own identity, ingredients and cooking method.",
    time: "PREP 35 MIN · COOK 60–75 MIN · SERVES 4–6",
    ingredients: [
      "3 cups broken rice, or another short- to medium-grain rice",
      "4 firm white-fish portions, such as grouper or snapper",
      "1 large bunch parsley",
      "3 garlic cloves",
      "1 small hot pepper, to taste",
      "1 medium onion, roughly chopped",
      "2 tablespoons neutral oil",
      "2 tablespoons tomato paste",
      "2 ripe tomatoes, blended",
      "1 small cabbage, cut into wedges",
      "2 carrots, peeled and cut into large pieces",
      "1 small cassava piece, peeled and cut into chunks (optional)",
      "1 small eggplant, cut into chunks",
      "4–5 cups water or light fish stock, as needed",
      "1 tablespoon tamarind paste or lemon juice, to taste",
      "Salt and black pepper, to taste"
    ],
    method: [
      "Pound or blend the parsley, garlic, hot pepper, a little onion, salt and black pepper into a coarse herb paste. Make a few small cuts in the fish and carefully fill them with some of the paste. Set aside to marinate while you prepare the sauce.",
      "Heat the oil in a large heavy pot. Add the remaining onion and cook until softened. Stir in the tomato paste and cook for 2–3 minutes, then add the blended tomatoes and cook until the mixture thickens and the raw tomato smell fades.",
      "Add water or light fish stock and bring to a gentle simmer. Season carefully. Add the firm vegetables first, followed by the eggplant. Simmer until just tender, lifting each vegetable out as it cooks so it does not become mushy.",
      "Lower the marinated fish into the broth and poach gently until just cooked. Remove it carefully and keep it warm. Add tamarind or lemon gradually, tasting for a balanced savoury, tangy flavour.",
      "Rinse the broken rice. If using regular rice, check its cooking time and adjust the liquid accordingly. Add the rice to the seasoned broth and cook gently, stirring only as needed, until tender and the liquid is absorbed. Add small amounts of hot water if required.",
      "Arrange the rice on a serving platter with the fish and vegetables. Spoon a little broth over the top and serve the remaining sauce alongside."
    ],
    finish: "Serve family-style with the fish and vegetables arranged over the rice. This is a distinct Senegalese dish, not simply another tomato jollof variation; ingredients and techniques vary between households."
  }
];

export default function JollofGuidePage() {
  return (
    <main className="jollof-page">
      <div className="jollof-topbar">
        <Link href="/#african-table"><ArrowLeft size={15}/> BACK TO THE AFRICAN TABLE</Link>
        <span>BRIGHTSIDE KITCHEN · THE RECIPE EDIT</span>
        <PrintButton />
      </div>
      <section className="jollof-hero">
        <div className="jollof-hero-image" role="img" aria-label="A bowl of richly coloured jollof rice with fresh herbs"/>
        <div className="jollof-hero-copy">
          <p className="eyebrow">THE AFRICAN TABLE · COLLECTION 01</p>
          <p className="jollof-overline">A BRIGHTSIDE KITCHEN RECIPE PREVIEW</p>
          <h1>The Jollof<br/><em>Rice Collection.</em></h1>
          <p>One beloved dish. Many brilliant ways to bring everyone to the table.</p>
          <span>3 RECIPES · WEST AFRICAN-INSPIRED · MADE TO SHARE</span>
        </div>
      </section>
      <section className="jollof-intro">
        <p className="eyebrow">A NOTE BEFORE YOU BEGIN</p>
        <h2>Start with the sauce.<br/><em>Let the rice do the rest.</em></h2>
        <p>Jollof is not one single fixed formula. Across West Africa, home cooks and party cooks build their own signature pots, adjusting pepper, seasoning, rice and technique to taste. This preview brings together three approachable versions inspired by Ghanaian and Nigerian home-style cooking, alongside a quicker weeknight pot.</p>
        <div className="jollof-tip"><strong>THE KEY TO GOOD JOLLOF</strong><span>Reduce the tomato-pepper base properly before adding rice. A concentrated sauce gives the grains flavour without leaving the finished pot wet or mushy.</span></div>
      </section>
      <section className="jollof-recipes">
        {recipes.map((recipe) => (
          <article className="jollof-recipe" key={recipe.number}>
            <div className="jollof-recipe-heading">
              <span>{recipe.number} / THE RECIPE</span>
              <small>{recipe.time}</small>
            </div>
            <h2>{recipe.name}</h2>
            <p className="jollof-note">{recipe.note}</p>
            <div className="jollof-recipe-columns">
              <div>
                <h3>What you’ll need</h3>
                <ul>{recipe.ingredients.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3>Let’s make it</h3>
                <ol>{recipe.method.map((step, index) => <li key={index}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
              </div>
            </div>
            <div className="jollof-finish"><strong>TO SERVE</strong><p>{recipe.finish}</p></div>
          </article>
        ))}
      </section>
      <section className="jollof-guide-notes">
        <p className="eyebrow">A FEW GOOD KITCHEN NOTES</p>
        <h2>Small details.<br/><em>Better rice.</em></h2>
        <div className="jollof-notes-grid">
          <div><strong>Choose your rice</strong><p>Long-grain parboiled rice is forgiving and helps the grains stay separate. Different brands absorb liquid differently, so use the liquid as a guide rather than an unbreakable rule.</p></div>
          <div><strong>Keep the heat low</strong><p>Once covered, jollof needs gentle, steady heat. A heavy-bottomed pot and a tight-fitting lid make a noticeable difference.</p></div>
          <div><strong>Be careful with stock</strong><p>Stock varies in saltiness. Use unsalted or low-salt stock where possible, then season gradually and taste the sauce before adding the rice.</p></div>
          <div><strong>Store leftovers safely</strong><p>Cool and refrigerate promptly in shallow containers. Reheat until steaming hot throughout, adding a splash of water if the rice has dried out.</p></div>
        </div>
      </section>
      <footer className="jollof-footer">
        <span>BRIGHTSIDE KITCHEN · GOOD FOOD, THOUGHTFULLY COLLECTED.</span>
        <Link href="/#african-table">EXPLORE THE AFRICAN TABLE <ArrowRight size={14}/></Link>
      </footer>
    </main>
  );
}
