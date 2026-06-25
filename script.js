const header = document.querySelector("[data-header]");
const productGrid = document.querySelector("[data-products]");

// Corrected 52 Chocolates Dataset with Ingredients, History, and Flavor profiles
const chocolates = [
  // BARS (15 items)
  {
    id: "bar-1",
    name: "Ecuador 72% Single Origin",
    category: "bars",
    tag: "Single Origin",
    price: 12,
    desc: "Deep cocoa body, roasted almond notes, and a clean red-fruit finish.",
    img: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=600&q=80",
    ingredients: "Organic Ecuadorian Cacao Beans, Organic Cane Sugar, Cocoa Butter.",
    history: "Sourced from a family-run cooperative in the Esmeraldas province. The beans are slow-fermented under banana leaves to preserve the rich, complex regional terroir.",
    flavors: ["Dark Cocoa", "Toasted Almond", "Plum"]
  },
  {
    id: "bar-2",
    name: "Madagascar 68% Sambirano",
    category: "bars",
    tag: "Fruit Notes",
    price: 13,
    desc: "Bright acidity, raspberry and citrus undertones with a smooth finish.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Madagascar Cacao, Cane Sugar, Organic Cocoa Butter.",
    history: "Harvested along the banks of the Sambirano River. The volcanic soil in this valley produces cacao beans celebrated globally for their naturally bright berry characteristics.",
    flavors: ["Raspberry", "Lemon Zest", "Vanilla Bean"]
  },
  {
    id: "bar-3",
    name: "Pistachio Rose White Slab",
    category: "bars",
    tag: "Limited Batch",
    price: 16,
    desc: "Silky white chocolate, roasted pistachios, organic rose petals, and berry crisp.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cocoa Butter, Whole Milk Powder, Cane Sugar, Roasted Pistachios, Organic Rosewater, Freeze-dried Raspberries.",
    history: "Inspired by traditional Persian confections. Hand-tempered and decorated in small batches in our laboratory to ensure a gorgeous floral arrangement on every single bar.",
    flavors: ["Creamy Milk", "Pistachio", "Rose Water"]
  },
  {
    id: "bar-4",
    name: "Sea Salt Dark Caramel",
    category: "bars",
    tag: "Classic Duo",
    price: 11,
    desc: "Crunchy Maldon sea salt flakes blended with rich 64% dark chocolate.",
    img: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao Beans, Cane Sugar, House Salted Butter Caramel, Maldon Sea Salt Flakes.",
    history: "We hand-crystallize natural salt crystals directly from marine waters. The flakes are hand-folded at the cooling stage so that the crispness is fully preserved inside the chocolate bar.",
    flavors: ["Rich Caramel", "Sea Salt", "Dark Toffee"]
  },
  {
    id: "bar-5",
    name: "Peruvian Chuncho 85%",
    category: "bars",
    tag: "Intense Cocoa",
    price: 14,
    desc: "Extra dark chocolate crafted from rare Chuncho beans, presenting soft herbal notes.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Rare Chuncho Cacao Beans, Cocoa Butter, Raw Sugar.",
    history: "Chuncho is one of the oldest cacao varieties in the world, growing high in the Andean slopes near Cusco. It contains unusually high levels of natural aromatic oils.",
    flavors: ["Herbal Tea", "Anise", "Robust Cocoa"]
  },
  {
    id: "bar-6",
    name: "Matcha Sesame White Bar",
    category: "bars",
    tag: "Specialty",
    price: 14,
    desc: "Premium Uji matcha white chocolate paired with toasted black sesame.",
    img: "https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cocoa Butter, Milk Powder, Organic Uji Matcha, Toasted Black Sesame Seeds.",
    history: "A collaboration with a multigenerational tea farm in Kyoto. The tea leaves are shade-grown and granite-milled into matcha, then folded into our rich white cocoa butter matrix.",
    flavors: ["Matcha", "Nutty Sesame", "Sweet Cream"]
  },
  {
    id: "bar-7",
    name: "Lavender Honey Milk Bar",
    category: "bars",
    tag: "Infusion",
    price: 12,
    desc: "Creamy 45% milk chocolate infused with French lavender and local wildflower honey.",
    img: "https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao Beans, Organic Whole Milk, Lavender Buds, Wildflower Honey Extract.",
    history: "We harvest organic lavender during peak bloom in Provence. The petals are vacuum-distilled with honey to isolate an aromatic nectar that flavors our milk chocolate.",
    flavors: ["Floral Lavender", "Sweet Honey", "Milk Caramel"]
  },
  {
    id: "bar-8",
    name: "Chili Lime Dark Bar",
    category: "bars",
    tag: "Spiced",
    price: 12,
    desc: "Zesty Mexican lime zest and a fiery kick of dried ancho chili in 70% dark.",
    img: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao Beans, Raw Cane Sugar, Dried Ancho Chili, Fresh Lime Zest.",
    history: "A tribute to Mesoamerican chocolate heritage, where chili was frequently paired with cacao. We use sun-dried ancho chilies from Oaxaca for a mild, smoky heat profile.",
    flavors: ["Lime Zest", "Smoky Chili", "Fudge"]
  },
  {
    id: "bar-9",
    name: "Hazelnut Feuilletine",
    category: "bars",
    tag: "Praline",
    price: 13,
    desc: "Milk chocolate bar filled with smooth hazelnut praline and crunchy wafer flakes.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao, Milk Powder, Roasted Hazelnuts, Crisp Feuilletine Wafer Crumbs.",
    history: "Crafted following the traditional French recipe. Piedmont hazelnuts are caramelized in copper pans and ground to a smooth paste, then mixed with crisp wafer elements.",
    flavors: ["Hazelnut", "Crisp Wafer", "Sweet Butter"]
  },
  {
    id: "bar-10",
    name: "Venezuelan Ocumare 75%",
    category: "bars",
    tag: "Single Origin",
    price: 15,
    desc: "Exceptional Criollo blend with warm honey, tobacco, and dried plum aromatics.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "Venezuelan Criollo Cacao, Cane Sugar, Organic Cocoa Butter.",
    history: "Sourced from the isolated coastal valley of Ocumare de la Costa. Criollo cacao is highly rare and offers some of the most complex, low-bitterness notes available.",
    flavors: ["Honey", "Sweet Tobacco", "Plum"]
  },
  {
    id: "bar-11",
    name: "Cardamom Coffee Dark Bar",
    category: "bars",
    tag: "Infusion",
    price: 13,
    desc: "Espresso grounds and crushed green cardamom pods in single-origin chocolate.",
    img: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao Beans, Organic Cane Sugar, Fresh Roasted Espresso Beans, Green Cardamom.",
    history: "Combining the rich profiles of dark roast coffee and spice. The cardamom pods are cracked and freshly roasted in our kitchen just hours before incorporation.",
    flavors: ["Espresso", "Cardamom Spice", "Earthy Cocoa"]
  },
  {
    id: "bar-12",
    name: "Smoked Almond Milk Chocolate",
    category: "bars",
    tag: "Nutty",
    price: 12,
    desc: "Hickory-smoked almonds combined with sweet, buttery 38% milk chocolate.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Whole Milk Powder, Cocoa Butter, Raw Sugar, Hickory-smoked Roasted Almonds.",
    history: "Almonds are smoked locally over oak wood chips for 4 hours before being crushed and layered into our creamy milk chocolate base.",
    flavors: ["Wood Smoke", "Roasted Almond", "Creamy Toffee"]
  },
  {
    id: "bar-13",
    name: "Vietnamese Ben Tre 78%",
    category: "bars",
    tag: "Single Origin",
    price: 14,
    desc: "Bold chocolate with distinct notes of green banana, coconut, and mild spices.",
    img: "https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=600&q=80",
    ingredients: "Vietnamese Cacao Beans, Raw Cane Sugar, Cocoa Butter.",
    history: "Harvested from the lush Mekong Delta region. The fertile, humid climate yields cacao beans with exceptional fruitiness and a spicy finish.",
    flavors: ["Banana Leaf", "Coconut Oil", "Warm Spice"]
  },
  {
    id: "bar-14",
    name: "Ruby Berry Crunch",
    category: "bars",
    tag: "Ruby Cacao",
    price: 15,
    desc: "Naturally pink ruby chocolate with freeze-dried strawberries and crispy pearls.",
    img: "https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&w=600&q=80",
    ingredients: "Ruby Cacao Butter, Milk Solids, Cane Sugar, Freeze-dried Strawberries, Biscuit Rice Pearls.",
    history: "Crafted from ruby cocoa beans which undergo specialized processing to unlock their natural pink hue and berry tartness without any artificial dyes.",
    flavors: ["Tart Berry", "Yogurt", "Crisp Biscuit"]
  },
  {
    id: "bar-15",
    name: "Gingerbread Winter Spiced",
    category: "bars",
    tag: "Seasonal",
    price: 13,
    desc: "Warm gingerbread spices and candied orange peel in velvety dark chocolate.",
    img: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao Beans, Candied Orange Peel, Ground Ginger, Cinnamon, Nutmeg, Cloves.",
    history: "A seasonal tribute bar made to warm cold winter evenings. Spiced with an organic, custom gingerbread blend ground in-house.",
    flavors: ["Cinnamon", "Candied Orange", "Clove"]
  },

  // BONBONS (15 items)
  {
    id: "bon-1",
    name: "Velvet Bonbon Box",
    category: "bonbons",
    tag: "Hand Painted",
    price: 34,
    desc: "Twelve meticulously hand-painted pieces featuring citrus, praline, and espresso ganache.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "Dark & Milk Chocolate Shells, Cream, Butter, Praline Paste, Citrus Purees, Espresso Distillate.",
    history: "A selection of our classic shell bonbons. Every single dome is individually splattered and painted with colored cocoa butter before casting.",
    flavors: ["Orange Blossom", "Espresso Cream", "Hazelnut Praline"]
  },
  {
    id: "bon-2",
    name: "Salted Butter Caramel Jewel",
    category: "bonbons",
    tag: "Signature",
    price: 18,
    desc: "Thin dark chocolate shells filled with liquid Breton salted butter caramel.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cacao Shell, Brittany Butter, Cream, Fleur de Sel, Caramelized Sugar.",
    history: "Our signature recipe. We boil French sugar syrup to a precise deep amber color before deglazing with thick organic cream and Breton butter.",
    flavors: ["Liquid Caramel", "Salted Butter", "Deep Toffee"]
  },
  {
    id: "bon-3",
    name: "Passionfruit Mango Heart",
    category: "bonbons",
    tag: "Fruity Ganache",
    price: 20,
    desc: "Bright tropical fruit reduction layered with white chocolate cream in a ruby shell.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Passionfruit Concentrate, Alphonso Mango Pulp, White Chocolate Ganache, Ruby Cocoa Shell.",
    history: "Crafted to balance rich dairy fat with sharp acidity. The center contains a tart tropical fruit reduction that bursts open upon biting.",
    flavors: ["Tart Mango", "Passionfruit", "Sweet Cream"]
  },
  {
    id: "bon-4",
    name: "Earl Grey Bergamot Dome",
    category: "bonbons",
    tag: "Tea Infusion",
    price: 19,
    desc: "Luxurious water ganache infused with organic Earl Grey tea leaves and bergamot oil.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "Dark Chocolate, Water, Bergamot Essential Oil, Earl Grey Loose Leaves.",
    history: "We use a water-based ganache to showcase the tea aromatics without the masking effects of dairy fat. The result is an incredibly pure tea release.",
    flavors: ["Earl Grey", "Citrus Bergamot", "Clean Cacao"]
  },
  {
    id: "bon-5",
    name: "Sicilian Pistachio Square",
    category: "bonbons",
    tag: "Artisanal",
    price: 22,
    desc: "Creamy white chocolate pistachio gianduja with a touch of sea salt.",
    img: "https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=600&q=80",
    ingredients: "Sicilian Pistachios, White Chocolate, Cocoa Butter, Sea Salt.",
    history: "Made with genuine Bronte pistachios harvested from the slopes of Mount Etna. These nuts are renowned for their intense emerald color and sweet, resinous flavor.",
    flavors: ["Roasted Pistachio", "Sweet Milk", "Sea Salt"]
  },
  {
    id: "bon-6",
    name: "Yuzu Ginger Gem",
    category: "bonbons",
    tag: "Exotic",
    price: 21,
    desc: "A combination of tart Japanese yuzu nectar and fresh ginger root infusion.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "Yuzu Juice, Ginger Nectar, White Chocolate Ganache, Dark Chocolate Shell.",
    history: "A complex pairing balancing the aromatic, citrusy yuzu rind with the warming warmth of organic pressed ginger juice.",
    flavors: ["Zesty Yuzu", "Ginger Heat", "Dark Chocolate"]
  },
  {
    id: "bon-7",
    name: "Tahitian Vanilla Bean Shell",
    category: "bonbons",
    tag: "Sweet Classic",
    price: 19,
    desc: "Smooth white chocolate ganache loaded with real Tahitian vanilla bean specks.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Tahitian Vanilla Pods, Cream, Cocoa Butter, White Chocolate Shell.",
    history: "Vanilla beans are split and scraped by hand, then steeped in organic heavy cream for 24 hours to extract the complete floral vanilla oil profile.",
    flavors: ["Vanilla Custard", "Floral Vanilla", "Sweet Cream"]
  },
  {
    id: "bon-8",
    name: "Hazelnut Praline Rose",
    category: "bonbons",
    tag: "Nutty",
    price: 20,
    desc: "Crisp hazelnut crunch inside a rich milk chocolate rose blossom mold.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Hazelnut Paste, Caramelized Wafers, Milk Chocolate Shell.",
    history: "Molded in a rose shape, this bonbon contains hazelnut gianduja whipped to a mousse-like consistency and topped with caramelized hazelnut shards.",
    flavors: ["Toasted Hazelnut", "Caramel Crisp", "Milk Cocoa"]
  },
  {
    id: "bon-9",
    name: "Single Malt Whiskey Barrel",
    category: "bonbons",
    tag: "Liquor Filled",
    price: 24,
    desc: "A rich dark chocolate casing containing 12-year-old single malt whiskey caramel.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "12-Year Single Malt Whiskey, Caramel Paste, 70% Dark Chocolate Shell.",
    history: "We infuse our liquid caramel with peated Speyside single malt whiskey. A robust casing prevents the evaporation of the spirit.",
    flavors: ["Peat Smoke", "Whiskey Caramel", "Oak Wood"]
  },
  {
    id: "bon-10",
    name: "Blackberry Balsamic Diamond",
    category: "bonbons",
    tag: "Sophisticated",
    price: 22,
    desc: "Tangy blackberry jam and aged balsamic vinegar ganache in deep dark chocolate.",
    img: "https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=600&q=80",
    ingredients: "Blackberry Reduction, Modena Balsamic Vinegar, Dark Chocolate Ganache.",
    history: "Using real 12-year barrel-aged balsamic vinegar of Modena. The vinegar adds a complex, woody acidity that pairs gorgeously with wild blackberries.",
    flavors: ["Tangled Blackberry", "Aged Balsamic", "Acidic Dark Cacao"]
  },
  {
    id: "bon-11",
    name: "Rosemary & Honeycomb Kiss",
    category: "bonbons",
    tag: "Herbal",
    price: 21,
    desc: "Fresh garden rosemary infusion paired with house-made honeycomb shards.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "Fresh Rosemary Herbs, Honey Comb Shards, Milk Chocolate Ganache.",
    history: "Rosemary leaves are bruised and heated in cream. Honeycomb is prepared by boiling sugar and baking soda to create crispy, airy bubbles, then crushed and mixed in.",
    flavors: ["Piney Rosemary", "Honeycomb Honey", "Milk Fudge"]
  },
  {
    id: "bon-12",
    name: "Coconut Lime Shell",
    category: "bonbons",
    tag: "Tropical",
    price: 18,
    desc: "White chocolate and coconut milk reduction flavored with fresh lime juice.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Coconut Milk Extract, White Chocolate, Lime Oil, Lime Juice.",
    history: "A dairy-free ganache center using pure coconut milk cream and cold-pressed key lime oil, set inside a crisp white chocolate shell.",
    flavors: ["Coconut Cream", "Lime Zest", "Vanilla White"]
  },
  {
    id: "bon-13",
    name: "Peanut Butter Crisp",
    category: "bonbons",
    tag: "Comfort Classic",
    price: 17,
    desc: "Slow-ground house peanut butter with Maldon sea salt and crunchy brown rice crisps.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Organic Roasted Peanuts, Malted Rice Crisps, Milk Chocolate Shell, Maldon Salt.",
    history: "We roast organic runner peanuts in small batches, mill them into a textured paste, add rice pearls, and seal them in premium milk chocolate casings.",
    flavors: ["Salty Peanut Butter", "Crispy Rice", "Milk Chocolate"]
  },
  {
    id: "bon-14",
    name: "Raspberry Rose Quartz",
    category: "bonbons",
    tag: "Floral & Tart",
    price: 22,
    desc: "Red raspberry ganache infused with culinary rosewater, inside a geometric shell.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "Raspberry Coulis, Rosewater Distillate, White Chocolate Shell.",
    history: "Every geometric shell is colored with red cocoa butter to evoke the look of a natural quartz gem. Inside is a tart raspberry puree infused with rosewater.",
    flavors: ["Red Raspberry", "Floral Rose", "Creamy Vanilla"]
  },
  {
    id: "bon-15",
    name: "Dark Espresso Cube",
    category: "bonbons",
    tag: "Coffee Ganache",
    price: 19,
    desc: "Intense Italian roast espresso folded into a dense, velvety 70% dark ganache.",
    img: "https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=600&q=80",
    ingredients: "Dark Roast Coffee Beans, Cacao Ganache, 72% Dark Shell.",
    history: "We work with local coffee roasters to select beans from Huehuetenango, Guatemala, pull fresh espresso shots, and incorporate them into the ganache.",
    flavors: ["Roasted Coffee", "Earthy Cocoa", "Dark Chocolate"]
  },

  // TRUFFLES (12 items)
  {
    id: "truf-1",
    name: "Classic French Cocoa Truffles",
    category: "truffles",
    tag: "Traditional",
    price: 22,
    desc: "Melt-in-your-mouth organic dark chocolate ganache dusted in premium cocoa powder.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Dark Cacao, Whipping Cream, Butter, Organic Cocoa Powder Coating.",
    history: "Hand-rolled following the original 1895 Chambéry recipe. The ganache is piped into irregular mounds, set, and tossed in rich cocoa powder.",
    flavors: ["Velvety Cocoa", "Sweet Butter", "Intense Dark Cacao"]
  },
  {
    id: "truf-2",
    name: "Champagne Truffle Stars",
    category: "truffles",
    tag: "Celebration",
    price: 28,
    desc: "Ganache blended with fine Marc de Champagne, coated in powdered sugar and edible gold dust.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "White Chocolate Ganache, Marc de Champagne Spirit, Powdered Sugar, Edible Gold Leaf.",
    history: "Reserved for celebrations. We use authentic Marc de Champagne, a distillate of select grapes from the Champagne region, to flavor the ganache.",
    flavors: ["Champagne", "Sweet Grapes", "Powdered Sugar"]
  },
  {
    id: "truf-3",
    name: "Salted Pecan Truffles",
    category: "truffles",
    tag: "Caramelized",
    price: 24,
    desc: "Butter pecan filling rolled in crushed roasted pecans and flaky sea salt.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Pecans, Salted Caramel Ganache, Crushed Pecan Dust, Flaky Sea Salt.",
    history: "Pecans are caramelized with maple sugar, ground with milk chocolate, shaped into globes, and rolled in roasted pecan crumbs for a crunchy texture.",
    flavors: ["Pecan Nut", "Maple Syrup", "Flaky Salt"]
  },
  {
    id: "truf-4",
    name: "Cognac Dark Truffles",
    category: "truffles",
    tag: "Spirited",
    price: 26,
    desc: "Rich 80% cocoa ganache spiked with premium French cognac and rolled in dark chocolate flakes.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "80% Dark Cacao, Cognac VSOP, Chocolate Curls.",
    history: "A very rich, low-sugar truffle for dark chocolate connoisseurs. The addition of aged cognac adds pleasant notes of oak and dried fruits.",
    flavors: ["Aged Cognac", "Intense Dark Chocolate", "Oak Wood"]
  },
  {
    id: "truf-5",
    name: "Double Milk Tea Truffle",
    category: "truffles",
    tag: "Creamy Infusion",
    price: 23,
    desc: "Infused with Assam black tea and condensed milk, dipped in white chocolate.",
    img: "https://images.unsplash.com/photo-1504973960431-1c467e159aa4?auto=format&fit=crop&w=600&q=80",
    ingredients: "Assam Black Tea Leaves, Condensed Milk Ganache, White Chocolate Glaze.",
    history: "Inspired by Hong Kong style milk tea. The black tea leaves are simmered directly in condensed milk to develop a deeply caramelized, milky flavor.",
    flavors: ["Black Tea", "Condensed Milk", "Sweet Vanilla"]
  },
  {
    id: "truf-6",
    name: "Smoked Chili Truffle",
    category: "truffles",
    tag: "Spiced",
    price: 22,
    desc: "Chipotle and cinnamon-spiced ganache rolled in dark chocolate shards.",
    img: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=600&q=80",
    ingredients: "Chipotle Peppers, Cinnamon Powder, Cocoa Ganache, Dark Shards.",
    history: "Using dry chipotle chilies smoked over wood. The spice heat builds slowly, complementing the earthy undertones of dark chocolate.",
    flavors: ["Chipotle Heat", "Wood Smoke", "Warm Cinnamon"]
  },
  {
    id: "truf-7",
    name: "Crème Brûlée Truffle",
    category: "truffles",
    tag: "Dessert Inspired",
    price: 25,
    desc: "Custard ganache inside a white shell, topped with hand-caramelized brown sugar.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Custard Cream, Egg Yolk Extract, Cocoa Butter, Caramelized Sugar Crust.",
    history: "We build a dense pastry cream ganache, encapsulate it in white chocolate, and use a cooking torch to caramelize brown turbinado sugar on the crown.",
    flavors: ["Caramelized Custard", "Egg Pastry", "Sweet Butter"]
  },
  {
    id: "truf-8",
    name: "Almond Amaretto Truffle",
    category: "truffles",
    tag: "Liquor",
    price: 26,
    desc: "Sweet amaretto liqueur blended with almond butter paste, coated in roasted flakes.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "Almond Paste, Amaretto Liqueur, Roasted Almond Shavings.",
    history: "An Italian-themed truffle featuring sweet almond liqueur and fine marzipan paste, coated in slivered, toasted almonds.",
    flavors: ["Sweet Amaretto", "Roasted Almond", "Marzipan"]
  },
  {
    id: "truf-9",
    name: "Matcha Dusted Truffle",
    category: "truffles",
    tag: "Uji Grade",
    price: 24,
    desc: "Smooth white chocolate and matcha cream filling, dusted generously with matcha green tea powder.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "White Chocolate, Uji Matcha Powder, Sweet Cream.",
    history: "Hand-rolled ganache made with organic white chocolate and sweet green tea solids, finished with a heavy sifting of pure green matcha.",
    flavors: ["Bitter Matcha", "Sweet Cream", "White Chocolate"]
  },
  {
    id: "truf-10",
    name: "Black Forest Cherry Truffle",
    category: "truffles",
    tag: "Classic",
    price: 25,
    desc: "Kirsch liqueur, sour cherry center, surrounded by dark ganache and chocolate shavings.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "Morello Cherries, Kirschwasser Cherry Brandy, Cacao Shavings.",
    history: "Contains a whole macerated sour cherry inside, soaked in Kirsch brandy, enveloped in dark chocolate, and rolled in delicate dark chocolate flakes.",
    flavors: ["Cherry Brandy", "Sour Cherry", "Fudge Shavings"]
  },
  {
    id: "truf-11",
    name: "Orange Zest Cacao Truffle",
    category: "truffles",
    tag: "Fruity",
    price: 23,
    desc: "Intense dark chocolate ganache flavored with organic orange zest, rolled in cacao nibs.",
    img: "https://images.unsplash.com/photo-1504973960431-1c467e159aa4?auto=format&fit=crop&w=600&q=80",
    ingredients: "Organic Orange Peel, Roasted Cacao Nibs, Cacao Ganache.",
    history: "We peel organic blood oranges and dry the rind. The dried rind is powdered and kneaded into dark chocolate ganache, then rolled in crunchy nibs.",
    flavors: ["Sweet Orange", "Bitter Nibs", "Earthy Cacao"]
  },
  {
    id: "truf-12",
    name: "Peppermint Bark Truffle",
    category: "truffles",
    tag: "Seasonal",
    price: 22,
    desc: "Double-layered white and dark chocolate ganache infused with natural peppermint oil.",
    img: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=600&q=80",
    ingredients: "Peppermint Herb Extract, White Chocolate, Dark Chocolate, Candy Cane Dust.",
    history: "A winter signature product containing a layer of cooling mint milk chocolate and a layer of rich dark chocolate, rolled in crushed candy canes.",
    flavors: ["Cool Peppermint", "Milk Chocolate", "Sweet Sugar"]
  },

  // GIFTS (10 items)
  {
    id: "gift-1",
    name: "The Atelier Hamper",
    category: "gifts",
    tag: "Gift Ready",
    price: 78,
    desc: "A select collection of bars, truffles, artisanal drinking chocolate, and a handwritten card.",
    img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=600&q=80",
    ingredients: "Various Selection (Bars, Truffles, Cocoa Cans).",
    history: "Our most requested gift set. Packed in a signature handmade cardboard box tied with custom satin ribbons.",
    flavors: ["Assorted Favorites", "Sweet Gifts", "Dark Cocoa Blend"]
  },
  {
    id: "gift-2",
    name: "Ultimate Tasting Flight Box",
    category: "gifts",
    tag: "Connoisseur",
    price: 45,
    desc: "Twenty-four mini single-origin tasting bars from 6 distinct global regions with a flavor wheel.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "Ecuadorian, Peruvian, Venezuelan, Madagascar, Vietnam, Dominican Republic Cacao.",
    history: "Designed for chocolate tastings at home. Includes detailed pairing instructions and a sensory map to identify unique notes.",
    flavors: ["Fruity Regions", "Spicy Origins", "Earthy Cocoa Profiles"]
  },
  {
    id: "gift-3",
    name: "The Masterpiece Collection",
    category: "gifts",
    tag: "Premium",
    price: 95,
    desc: "An oversized luxury box featuring a selection of our finest hand-painted bonbons and truffles.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "Various Hand-painted Bonbon & Rolled Truffle Selection.",
    history: "Our ultimate chocolate presentation. Represents over 18 hours of combined craftsmanship and decorating labor.",
    flavors: ["Artisanal Assortment", "Sweet Ganache", "Rich Spiced Creams"]
  },
  {
    id: "gift-4",
    name: "Sommelier Chocolate & Tea Kit",
    category: "gifts",
    tag: "Pairing Box",
    price: 60,
    desc: "Four select chocolate bars curated to pair with three single-estate loose leaf teas.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80",
    ingredients: "Four Chocolate Bars, Darjeeling First Flush, Oolong, Lapsang Souchong Tea.",
    history: "Developed with professional tea sommeliers. The roasted profiles of oolongs and smoked teas pair gorgeously with single-origin cacaos.",
    flavors: ["Steeped Tea", "Smoked Leaves", "Balanced Chocolate"]
  },
  {
    id: "gift-5",
    name: "Vegan Dark Lover's Set",
    category: "gifts",
    tag: "Plant Based",
    price: 42,
    desc: "Five single-origin high-percentage dark bars, cocoa nibs, and organic drinking chocolate.",
    img: "https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cocoa Butter, Sugar, Cacao Shards, Pure Cocoa Powders.",
    history: "Entirely plant-based selection utilizing zero dairy fats. Highlights the pure, raw botanical intensity of cacao.",
    flavors: ["Intense Dark Cacao", "Roasted Nibs", "Rich Cocoa Powders"]
  },
  {
    id: "gift-6",
    name: "Bridal Chocolate Favor Box",
    category: "gifts",
    tag: "Party Favor",
    price: 32,
    desc: "Set of six mini custom boxes containing 4 hand-picked bonbons each, perfect for events.",
    img: "https://images.unsplash.com/photo-1504973960431-1c467e159aa4?auto=format&fit=crop&w=600&q=80",
    ingredients: "Selected Filled Bonbons.",
    history: "Custom configurations designed to offer beautiful dessert options at wedding receptions and ceremonies.",
    flavors: ["Sweet Praline", "Tart Berries", "Rich Caramel Jewels"]
  },
  {
    id: "gift-7",
    name: "Hot Chocolate Artisan Kit",
    category: "gifts",
    tag: "Comfort Set",
    price: 38,
    desc: "Premium cacao shavings, vanilla-infused marshmallows, and a custom ceramic mug.",
    img: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=600&q=80",
    ingredients: "Cocoa Shavings, Sugar, Gelatin, Vanilla Extract.",
    history: "We shave our chocolate bars into fine flakes that melt instantly in hot milk to produce a rich European-style drinking chocolate.",
    flavors: ["Fudge Milk", "Sweet Vanilla", "Toasted Marshmallow"]
  },
  {
    id: "gift-8",
    name: "Chocolatier Baking Masterbox",
    category: "gifts",
    tag: "For Bakers",
    price: 55,
    desc: "Professional-grade dark callets, cocoa butter, Dutch cocoa powder, and recipe card.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    ingredients: "70% Cocoa Callets, Pure Cocoa Butter, Alkalized Dutch Cocoa Powder.",
    history: "Designed for home baking enthusiasts. Contains the exact high-grade chocolate droplets and butter blocks we use in our professional kitchen.",
    flavors: ["Bitter Cocoa Solids", "Fatty Butter", "Rich Fudge Baking"]
  },
  {
    id: "gift-9",
    name: "Miniature Bar Gift Pack",
    category: "gifts",
    tag: "Sampler Set",
    price: 25,
    desc: "Eight miniature versions of our signature flavored bars tied in a custom paper band.",
    img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80",
    ingredients: "Various sampler bar ingredients.",
    history: "A mini chocolate library containing a small taste of all our signature flavored collections.",
    flavors: ["Assorted Samplers", "Sweet Milk", "Rich Dark Blends"]
  },
  {
    id: "gift-10",
    name: "Holiday Spruce Gift Box",
    category: "gifts",
    tag: "Seasonal Pack",
    price: 50,
    desc: "Pine and cinnamon-infused chocolates in a limited-edition wooden keepsake box.",
    img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=600&q=80",
    ingredients: "Assorted Chocolates, Pine Needles infusion, Cinnamon Extract.",
    history: "Packaged in reusable wooden boxes made by local carpenters, offering an aromatic infusion of evergreen and winter spices.",
    flavors: ["Evergreen Pine", "Warm Cinnamon", "Woody Cacao"]
  }
];

// Supabase Configuration
const supabaseUrl = "https://htpgrtmfweuqfyesryuc.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0cGdydG1md2V1cWZ5ZXNyeXVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3ODQ3MjksImV4cCI6MjA5NzM2MDcyOX0.rhJCsE7E2xswZCSwqNpTQp3HmeasNXac9So7ORQQlWs";
let supabase = null;
try {
  if (window.supabase && window.supabase.createClient) {
    supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
  } else {
    console.warn("Supabase SDK not loaded. Auth and cloud features will be disabled.");
  }
} catch (e) {
  console.error("Failed to initialize Supabase:", e);
}

// Reactive State variables
const state = {
  currentUser: null,
  favorites: [],
  cart: [],
  lastChoiceAction: null,
  choiceToastTimer: null,
  productRenderTimer: null,
  commentsCache: {} // Cache to hold comments parsed locally
};

const imagePalette = ["#48282b", "#8d304b", "#7a8b68", "#d6a756", "#6f6264"];

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const createPlaceholderImage = (item) => {
  const color = imagePalette[Math.abs(item.id.length + item.name.length) % imagePalette.length];
  const shortName = item.name.length > 28 ? `${item.name.slice(0, 25)}...` : item.name;
  const label = escapeHtml(shortName);
  const tag = escapeHtml(item.tag || "Maison Cacao");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${color}"/>
          <stop offset="1" stop-color="#211719"/>
        </linearGradient>
        <radialGradient id="shine" cx="30%" cy="24%" r="70%">
          <stop offset="0" stop-color="#fffaf4" stop-opacity=".34"/>
          <stop offset=".52" stop-color="#d6a756" stop-opacity=".16"/>
          <stop offset="1" stop-color="#211719" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="900" height="675" fill="url(#g)"/>
      <rect width="900" height="675" fill="url(#shine)"/>
      <g opacity=".18" fill="#fffaf4">
        <circle cx="160" cy="130" r="76"/>
        <circle cx="755" cy="535" r="105"/>
        <rect x="235" y="145" width="430" height="280" rx="42" transform="rotate(-8 450 285)"/>
      </g>
      <g fill="#fffaf4" font-family="Inter, Arial, sans-serif" text-anchor="middle">
        <text x="450" y="308" font-size="46" font-weight="800">Maison Cacao</text>
        <text x="450" y="362" font-size="26" font-weight="700" opacity=".9">${tag}</text>
        <text x="450" y="426" font-size="30" font-weight="800">${label}</text>
      </g>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

chocolates.forEach((item, index) => {
  item.rating = Number((4.4 + ((index * 7) % 6) / 10).toFixed(1));
  item.sales = 180 - ((index * 13) % 95);
  item.arrivalRank = chocolates.length - index;
  item.placeholder = createPlaceholderImage(item);
});

const getProductImage = (item) => item.placeholder || item.img;

window.handleProductImageError = (image) => {
  const item = chocolates.find((product) => product.id === image.dataset.productId);
  if (!item) return;
  image.onerror = null;
  image.src = item.placeholder;
  image.classList.add("is-placeholder");
};

const createRating = (rating) => `
  <div class="product-rating" aria-label="${rating} out of 5 stars">
    <span aria-hidden="true">★★★★★</span>
    <strong>${rating}</strong>
  </div>
`;

const createProductCard = (item, options = {}) => {
  const { compact = false, showDescription = true, carousel = false } = options;
  const isFavorited = state.favorites.includes(item.id);
  const card = document.createElement("article");
  card.className = `product-card ${compact ? "compact-card" : ""} ${carousel ? "carousel-card" : "reveal-dynamic"}`.trim();
  card.dataset.category = item.category;

  card.innerHTML = `
    <div class="product-media" onclick="openProductDetails('${item.id}')">
      <img
        src="${getProductImage(item)}"
        alt="${escapeHtml(item.name)}"
        loading="${carousel ? "eager" : "lazy"}"
        data-product-id="${item.id}"
        onerror="handleProductImageError(this)"
      />
      <button class="quick-view-btn" type="button" onclick="event.stopPropagation(); openProductDetails('${item.id}')">Quick View</button>
    </div>
    <div class="product-info">
      <div class="card-header-row">
        <span>${escapeHtml(item.tag)}</span>
        <button class="favorite-toggle-btn ${isFavorited ? "is-active" : ""}"
                type="button"
                aria-label="Favorite ${escapeHtml(item.name)}"
                onclick="handleFavoriteToggle(event, '${item.id}')">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${isFavorited ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        </button>
      </div>
      <h3 onclick="openProductDetails('${item.id}')">${escapeHtml(item.name)}</h3>
      ${createRating(item.rating)}
      ${showDescription ? `<p onclick="openProductDetails('${item.id}')">${escapeHtml(item.desc)}</p>` : ""}
      <div class="product-footer">
        <strong>$${item.price}</strong>
        <button class="icon-button" type="button" aria-label="Add ${escapeHtml(item.name)} to bag" onclick="handleAddToCart('${item.id}')">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>
    </div>
  `;

  const btn = card.querySelector(".icon-button");
  if (btn) {
    btn.addEventListener("click", () => {
      btn.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.86)" },
          { transform: "scale(1)" }
        ],
        { duration: 260, easing: "ease-out" }
      );
    });
  }

  return card;
};

const renderHomepageProductSections = () => {
  const topCarousel = document.querySelector("[data-top-carousel]");
  const topSales = document.querySelector("[data-top-sales]");
  const newArrivals = document.querySelector("[data-new-arrivals]");
  const topProducts = chocolates.slice(0, 10);

  if (topCarousel) {
    topCarousel.innerHTML = "";
    [...topProducts, ...topProducts].forEach((item) => {
      topCarousel.appendChild(createProductCard(item, { compact: true, showDescription: false, carousel: true }));
    });
  }

  if (topSales) {
    topSales.innerHTML = "";
    chocolates
      .slice()
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 8)
      .forEach((item, index) => {
        const card = createProductCard(item, { compact: true });
        topSales.appendChild(card);
        setTimeout(() => card.classList.add("is-visible"), index * 35);
      });
  }

  if (newArrivals) {
    newArrivals.innerHTML = "";
    chocolates
      .slice()
      .sort((a, b) => b.arrivalRank - a.arrivalRank)
      .slice(0, 8)
      .forEach((item, index) => {
        const card = createProductCard(item, { compact: true });
        newArrivals.appendChild(card);
        setTimeout(() => card.classList.add("is-visible"), index * 35);
      });
  }
};

const getChoiceQuantity = (productId) => {
  const choice = state.cart.find((item) => item.product_id === productId);
  return choice ? choice.quantity : 0;
};

const renderChoicesModal = () => {
  const list = document.querySelector("[data-choices-list]");
  if (!list) return;

  if (state.cart.length === 0) {
    list.innerHTML = `
      <div class="choices-empty">
        <strong>No choices yet</strong>
        <p>Tap the plus button on any product to add it here.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = state.cart
    .map((choice) => {
      const item = chocolates.find((product) => product.id === choice.product_id);
      if (!item) return "";
      return `
        <div class="choice-row">
          <img src="${getProductImage(item)}" alt="${escapeHtml(item.name)}" data-product-id="${item.id}" onerror="handleProductImageError(this)" />
          <div class="choice-row-copy">
            <h3>${escapeHtml(item.name)}</h3>
            <span>$${item.price} x ${choice.quantity}</span>
          </div>
          <button type="button" class="choice-remove-btn" onclick="removeChoice('${item.id}')">Remove</button>
        </div>
      `;
    })
    .join("");
};

window.openChoicesModal = () => {
  renderChoicesModal();
  const modal = document.getElementById("choices-modal");
  if (modal) {
    modal.classList.add("is-active");
    document.body.style.overflow = "hidden";
  }
};

window.closeChoicesModal = () => {
  const modal = document.getElementById("choices-modal");
  if (modal) {
    modal.classList.remove("is-active");
    document.body.style.overflow = "";
  }
};

window.removeChoice = (productId) => {
  state.cart = state.cart.filter((choice) => choice.product_id !== productId);
  saveLocalStoreState();
  updateCartCountUI();
  renderChoicesModal();
};

const showChoiceToast = (item, previousQuantity) => {
  const toast = document.getElementById("choice-toast");
  if (!toast) return;

  state.lastChoiceAction = { productId: item.id, previousQuantity };
  clearTimeout(state.choiceToastTimer);

  toast.innerHTML = `
    <div>
      <strong>${escapeHtml(item.name)}</strong>
      <span>added to Choices</span>
    </div>
    <button type="button" onclick="undoLastChoice()">Cancel</button>
  `;
  toast.classList.add("is-active");

  state.choiceToastTimer = setTimeout(() => {
    toast.classList.remove("is-active");
    state.lastChoiceAction = null;
  }, 4200);
};

window.undoLastChoice = () => {
  if (!state.lastChoiceAction) return;
  const { productId, previousQuantity } = state.lastChoiceAction;
  const existingIndex = state.cart.findIndex((choice) => choice.product_id === productId);

  if (previousQuantity === 0) {
    state.cart = state.cart.filter((choice) => choice.product_id !== productId);
  } else if (existingIndex > -1) {
    state.cart[existingIndex].quantity = previousQuantity;
  }

  saveLocalStoreState();
  updateCartCountUI();
  renderChoicesModal();

  const toast = document.getElementById("choice-toast");
  if (toast) toast.classList.remove("is-active");
  state.lastChoiceAction = null;
};

const readLocalState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (err) {
    console.warn(`Could not read ${key} from local storage.`, err);
    return fallback;
  }
};

const writeLocalState = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Could not save ${key} to local storage.`, err);
  }
};

const loadLocalStoreState = () => {
  state.favorites = readLocalState("maison-cacao-favorites", []);
  state.cart = readLocalState("maison-cacao-cart", []);
};

const saveLocalStoreState = () => {
  writeLocalState("maison-cacao-favorites", state.favorites);
  writeLocalState("maison-cacao-cart", state.cart);
};

// Sync auth state and load client database tables
const listenAuthState = () => {
  if (!supabase) {
    loadLocalStoreState();
    renderHeaderAuth();
    updateCartCountUI();
    renderProducts("all");
    return;
  }
  supabase.auth.onAuthStateChange(async (event, session) => {
    if (session) {
      state.currentUser = session.user;
      renderHeaderAuth();
      // Load user database data concurrently
      await Promise.all([syncFavoritesFromDb(), syncCartFromDb()]);
    } else {
      state.currentUser = null;
      state.favorites = [];
      state.cart = [];
      renderHeaderAuth();
    }
    updateCartCountUI();
    
    // Rerender products listing depending on the current active tab
    const activeTab = document.querySelector("[data-filter].is-active");
    const activeFilter = activeTab ? activeTab.dataset.filter : "all";
    renderProducts(activeFilter);
  });
};

// Sync Favorites
const syncFavoritesFromDb = async () => {
  if (!state.currentUser || !supabase) return;
  try {
    const { data, error } = await supabase
      .from("favorites")
      .select("product_id")
      .eq("user_id", state.currentUser.id);

    if (error) throw error;
    state.favorites = (data || []).map((item) => item.product_id);
  } catch (err) {
    console.error("Error fetching favorites: ", err);
  }
};

const syncCartFromDb = async () => {
  if (!state.currentUser || !supabase) return;
  try {
    const { data, error } = await supabase
      .from("cart_items")
      .select("product_id, quantity")
      .eq("user_id", state.currentUser.id);

    if (error) throw error;
    state.cart = data || [];
    updateCartCountUI();
  } catch (err) {
    console.error("Error fetching cart: ", err);
  }
};

// Add to Cart Logic
window.handleAddToCart = async (productId) => {
  const item = chocolates.find((c) => c.id === productId);
  if (!item) return;

  try {
    const existingIndex = state.cart.findIndex((c) => c.product_id === productId);
    let newQty = 1;
    const previousQuantity = existingIndex > -1 ? state.cart[existingIndex].quantity : 0;

    if (existingIndex > -1) {
      newQty = state.cart[existingIndex].quantity + 1;
      state.cart[existingIndex].quantity = newQty;
    } else {
      state.cart.push({ product_id: productId, quantity: 1 });
    }

    updateCartCountUI();
    saveLocalStoreState();
    renderChoicesModal();
    showChoiceToast(item, previousQuantity);

    // Upsert into Supabase
    if (state.currentUser && supabase) {
      const { error } = await supabase
        .from("cart_items")
        .upsert({
          user_id: state.currentUser.id,
          product_id: productId,
          quantity: newQty
        }, { onConflict: "user_id, product_id" });

      if (error) throw error;
    }
  } catch (err) {
    console.error("Error updating cart database: ", err);
  }
};

const updateCartCountUI = () => {
  const badge = document.getElementById("cart-badge");
  if (!badge) {
    const choicesBtn = document.querySelector(".header-action");
    if (choicesBtn) {
      choicesBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7 9 18l-5-5"/><path d="M15 7h5v5"/></svg> Choices <span class="cart-badge" id="cart-badge">0</span>`;
    }
  }

  const freshBadge = document.getElementById("cart-badge");
  if (freshBadge) {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    freshBadge.innerText = totalItems;
    freshBadge.style.display = totalItems > 0 ? "inline-flex" : "none";
  }
};

// Render User Login Status on Navigation Header
const renderHeaderAuth = () => {
  const authContainer = document.getElementById("auth-header-container");
  if (!authContainer) return;

  if (state.currentUser) {
    const emailName = state.currentUser.email.split("@")[0];
    const username = state.currentUser.user_metadata.full_name || emailName;
    const profilePic = state.currentUser.user_metadata.avatar_url;

    authContainer.innerHTML = `
      <div class="user-profile-widget">
        ${profilePic ? `<img src="${profilePic}" class="profile-avatar" alt="${username}" />` : `<div class="profile-avatar-fallback">${username[0].toUpperCase()}</div>`}
        <span class="user-greeting">Hi, <strong>${username}</strong></span>
      </div>
      <button class="auth-btn logout" onclick="handleLogout()">Logout</button>
    `;
  } else {
    authContainer.innerHTML = `
      <button class="auth-btn login" onclick="openLoginModal()">Sign In</button>
    `;
  }
};

// Render Product grid
const renderProducts = (filter = "all") => {
  if (!productGrid) return;

  clearTimeout(state.productRenderTimer);
  productGrid.style.opacity = "0";
  productGrid.style.transform = "translateY(12px)";
  productGrid.style.transition = "opacity 320ms cubic-bezier(0.16, 1, 0.3, 1), transform 320ms cubic-bezier(0.16, 1, 0.3, 1)";

  state.productRenderTimer = setTimeout(() => {
    productGrid.innerHTML = "";

    let filteredChocolates = [];
    if (filter === "favorites") {
      filteredChocolates = chocolates.filter((item) => state.favorites.includes(item.id));
    } else {
      filteredChocolates = chocolates.filter(
        (item) => filter === "all" || item.category === filter
      );
    }

    if (filteredChocolates.length === 0) {
      productGrid.innerHTML = `
        <div class="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-off"><path d="M16.5 9.4 7.55 18.24a1.25 1.25 0 0 1-1.8-.1l-2.43-2.6a1.34 1.34 0 0 1-.12-1.78l.12-.13a1.44 1.44 0 0 1 1.89-.12l1.5 1.26a1.25 1.25 0 0 0 1.76-.17L16.5 9.4Z"/><path d="M20 7.5a4.5 4.5 0 0 0-7.5-3.3M9 4a4.5 4.5 0 0 0-5.5 5.5"/></svg>
          <p>No items found. ${filter === "favorites" ? "Sign in and heart items to display them in your favorites list." : ""}</p>
        </div>
      `;
      productGrid.style.opacity = "1";
      productGrid.style.transform = "translateY(0)";
      return;
    }

    filteredChocolates.forEach((item, index) => {
      const card = createProductCard(item);
      productGrid.appendChild(card);

      // Stagger reveal animation per card
      setTimeout(() => {
        card.classList.add("is-visible");
      }, index * 25);
    });

    productGrid.style.opacity = "1";
    productGrid.style.transform = "translateY(0)";
  }, 260);
};

// Toggle Favorites
window.handleFavoriteToggle = async (event, id) => {
  event.stopPropagation();

  if (!state.currentUser) {
    // Favorites still work locally before sign-in; signing in only enables cloud sync.
  }

  const idx = state.favorites.indexOf(id);
  const isAdding = idx === -1;

  if (isAdding) {
    state.favorites.push(id);
  } else {
    state.favorites.splice(idx, 1);
  }

  // Highlight heart inside DOM instantly
  const btn = event.currentTarget;
  btn.classList.toggle("is-active", isAdding);
  const svg = btn.querySelector("svg");
  svg.setAttribute("fill", isAdding ? "currentColor" : "none");

  // Animate heart click
  btn.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.4)", color: "#8d304b" },
      { transform: "scale(1)" }
    ],
    { duration: 320, easing: "cubic-bezier(0.175, 0.885, 0.32, 1.275)" }
  );

  try {
    saveLocalStoreState();

    if (state.currentUser && supabase) {
      if (isAdding) {
        await supabase
          .from("favorites")
          .insert({ user_id: state.currentUser.id, product_id: id });
      } else {
        await supabase
          .from("favorites")
          .delete()
          .eq("user_id", state.currentUser.id)
          .eq("product_id", id);
      }
    }
  } catch (err) {
    console.error("Error updating favorites database: ", err);
  }

  // If in Favorites filter tab, re-render listing
  const activeTab = document.querySelector("[data-filter].is-active");
  if (activeTab && activeTab.dataset.filter === "favorites") {
    renderProducts("favorites");
  }
  renderHomepageProductSections();
};

// Google Auth Actions
window.openLoginModal = () => {
  const modal = document.getElementById("login-modal");
  if (modal) {
    modal.classList.add("is-active");
    document.body.style.overflow = "hidden";
  }
};

window.closeLoginModal = () => {
  const modal = document.getElementById("login-modal");
  if (modal) {
    modal.classList.remove("is-active");
    document.body.style.overflow = "";
  }
};

window.handleGoogleLogin = async () => {
  if (!supabase) { alert("Auth service unavailable. Please try again later."); return; }
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + window.location.pathname
      }
    });
    if (error) throw error;
  } catch (err) {
    console.error("Error signing in with Google: ", err.message);
  }
};

window.handleLogout = async () => {
  if (!supabase) return;
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (err) {
    console.error("Error signing out: ", err.message);
  }
};

// Details Modal Management
window.openProductDetails = (id) => {
  const item = chocolates.find((c) => c.id === id);
  if (!item) return;

  const modal = document.getElementById("details-modal");
  if (!modal) return;

  const modalBody = modal.querySelector("[data-details-body]");
  if (!modalBody) return;

  modalBody.innerHTML = `
    <div class="details-split">
      <div class="details-media-pane">
        <img
          src="${getProductImage(item)}"
          alt="${escapeHtml(item.name)}"
          data-product-id="${item.id}"
          onerror="handleProductImageError(this)"
        />
        <div class="details-flavor-tags">
          ${item.flavors.map(f => `<span class="flavor-tag">${escapeHtml(f)}</span>`).join("")}
        </div>
      </div>
      <div class="details-content-pane">
        <div class="details-meta">
          <span class="details-tag">${escapeHtml(item.tag)}</span>
          <span class="details-price">$${item.price}</span>
        </div>
        <h2>${escapeHtml(item.name)}</h2>
        ${createRating(item.rating)}
        
        <div class="details-info-section">
          <h3>The Origin & History</h3>
          <p>${escapeHtml(item.history)}</p>
        </div>

        <div class="details-info-section">
          <h3>Ingredients</h3>
          <p class="ingredients-list">${escapeHtml(item.ingredients)}</p>
        </div>

        <!-- Comments & Reviews System -->
        <div class="details-comments-section">
          <h3>Artisan Reviews</h3>
          <div class="comments-list" id="modal-comments-list">
            <!-- Dynamic comments injected here -->
          </div>
          
          <form class="comment-form" onsubmit="handleCommentSubmit(event, '${item.id}')">
            <input type="text" id="comment-text-input" placeholder="${state.currentUser ? "Leave your feedback..." : "Please Sign In to leave comments..."}" ${state.currentUser ? "" : "disabled"} required />
            <button type="submit" class="comment-submit-btn" ${state.currentUser ? "" : "disabled"}>Post</button>
          </form>
        </div>
      </div>
    </div>
  `;

  renderCommentsList(item.id);

  modal.classList.add("is-active");
  document.body.style.overflow = "hidden";
};

window.closeDetailsModal = () => {
  const modal = document.getElementById("details-modal");
  if (modal) {
    modal.classList.remove("is-active");
    document.body.style.overflow = "";
  }
};

// Render Comments List from Supabase Database
const renderCommentsList = async (productId) => {
  const listEl = document.getElementById("modal-comments-list");
  if (!listEl) return;

  if (!supabase) {
    listEl.innerHTML = `<p class="no-comments">No reviews yet. Be the first to share your tasting thoughts.</p>`;
    return;
  }

  listEl.innerHTML = `<div class="loading-comments">Loading review thoughts...</div>`;

  try {
    const { data, error } = await supabase
      .from("comments")
      .select("username, text, created_at")
      .eq("product_id", productId)
      .order("created_at", { ascending: true });

    if (error) throw error;

    const comments = data || [];

    if (comments.length === 0) {
      listEl.innerHTML = `<p class="no-comments">No reviews yet. Be the first to share your tasting thoughts.</p>`;
      return;
    }

    listEl.innerHTML = comments
      .map(
        (c) => `
        <div class="comment-bubble">
          <div class="comment-header">
            <strong>${c.username}</strong>
            <span>${c.created_at.split("T")[0]}</span>
          </div>
          <p>${c.text}</p>
        </div>
      `
      )
      .join("");

    listEl.scrollTop = listEl.scrollHeight;
  } catch (err) {
    console.error("Error reading comments: ", err);
    listEl.innerHTML = `<p class="no-comments">Failed to load comments from database.</p>`;
  }
};

window.handleCommentSubmit = async (event, productId) => {
  event.preventDefault();
  const input = document.getElementById("comment-text-input");
  if (!input || !input.value.trim() || !state.currentUser || !supabase) return;

  const emailName = state.currentUser.email.split("@")[0];
  const author = state.currentUser.user_metadata.full_name || emailName;
  const commentText = input.value.trim();

  try {
    const { error } = await supabase
      .from("comments")
      .insert({
        user_id: state.currentUser.id,
        username: author,
        product_id: productId,
        text: commentText
      });

    if (error) throw error;

    // Refresh list
    renderCommentsList(productId);
    input.value = "";
  } catch (err) {
    console.error("Error inserting comment: ", err);
  }
};

// Filter Buttons Setup
const setupFilters = () => {
  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");

      renderProducts(filter);
    });
  });
};

const setupDraggableCarousel = () => {
  const carousel = document.querySelector(".top-carousel");
  if (!carousel) return;

  let isDragging = false;
  let hasMoved = false;
  let startX = 0;
  let startScrollLeft = 0;

  carousel.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    isDragging = true;
    hasMoved = false;
    startX = event.clientX;
    startScrollLeft = carousel.scrollLeft;
    carousel.classList.add("is-dragging");
    carousel.setPointerCapture(event.pointerId);
  });

  carousel.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 4) hasMoved = true;
    carousel.scrollLeft = startScrollLeft - delta;
  });

  const stopDrag = (event) => {
    if (!isDragging) return;
    isDragging = false;
    carousel.classList.remove("is-dragging");
    if (carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }
  };

  carousel.addEventListener("pointerup", stopDrag);
  carousel.addEventListener("pointercancel", stopDrag);
  carousel.addEventListener("lostpointercapture", () => {
    isDragging = false;
    carousel.classList.remove("is-dragging");
  });
  carousel.addEventListener(
    "click",
    (event) => {
      if (hasMoved) {
        event.preventDefault();
        event.stopPropagation();
      }
      hasMoved = false;
    },
    true
  );
};

const setupOpeningPour = () => {
  const opening = document.querySelector(".opening-pour");
  if (!opening) return;

  document.body.classList.add("is-loading");
  window.setTimeout(() => {
    document.body.classList.remove("is-loading");
    opening.setAttribute("aria-hidden", "true");
  }, 1520);
  window.setTimeout(() => {
    opening.remove();
  }, 1900);
};

const setupScrollChocolate = () => {
  const scene = document.querySelector("[data-scroll-chocolate]");
  if (!scene) return;

  const section = scene.closest(".scroll-cacao");
  if (!section) return;

  let ticking = false;
  const updateCrack = () => {
    const rect = section.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const travel = Math.max(section.offsetHeight - viewport * 0.38, 1);
    const rawProgress = (viewport * 0.72 - rect.top) / travel;
    const progress = Math.min(Math.max(rawProgress, 0), 1);
    section.style.setProperty("--crack", progress.toFixed(3));
    ticking = false;
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateCrack);
  };

  updateCrack();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
};

// Setup Scroll Animation for Static Revealing Elements
const setupScrollObserver = () => {
  const revealItems = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 45, 200)}ms`;
    revealObserver.observe(item);
  });
};

// Custom Luxury Mouse Cursor & Scroll Indicator
const setupLuxuryEffects = () => {
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress-bar";
  document.body.appendChild(progressBar);

  let progressTicking = false;
  const updateProgress = () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    progressBar.style.width = scrolled + "%";
    progressTicking = false;
  };

  window.addEventListener("scroll", () => {
    if (!progressTicking) {
      requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });

  updateProgress();

  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
    return;
  }

  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  document.body.appendChild(cursor);

  const cursorDot = document.createElement("div");
  cursorDot.className = "custom-cursor-dot";
  document.body.appendChild(cursorDot);

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let cursorVisible = false;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorVisible = true;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    cursorVisible = false;
  });

  const animateCursor = () => {
    const xp = 0.16;
    cursorX += (mouseX - cursorX) * xp;
    cursorY += (mouseY - cursorY) * xp;
    
    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";
    cursor.style.opacity = cursorVisible ? "1" : "0";
    cursorDot.style.opacity = cursorVisible ? "1" : "0";
    
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  // Hover states expansion
  const interactiveSelector = "a, button, [data-filter], .icon-button, .brand, .favorite-toggle-btn, .details-media-pane, .comment-submit-btn, .product-media, .google-login-btn";
  const wiredHoverItems = new WeakSet();
  const enterHover = () => {
    cursor.classList.add("cursor-hover");
    cursorDot.classList.add("cursor-hover-dot");
  };
  const leaveHover = () => {
    cursor.classList.remove("cursor-hover");
    cursorDot.classList.remove("cursor-hover-dot");
  };
  const setupHoverListeners = () => {
    document.querySelectorAll(interactiveSelector).forEach((item) => {
      if (wiredHoverItems.has(item)) return;
      wiredHoverItems.add(item);
      item.addEventListener("mouseenter", enterHover);
      item.addEventListener("mouseleave", leaveHover);
    });
  };
  setupHoverListeners();

  const observer = new MutationObserver(setupHoverListeners);
  if (productGrid) {
    observer.observe(productGrid, { childList: true });
  }
};

// Header scroll effect
const updateHeader = () => {
  if (header) {
    const forceScrolled = document.body.classList.contains("collections-page");
    header.classList.toggle("is-scrolled", forceScrolled || window.scrollY > 40);
  }
};

// Initial setup
document.addEventListener("DOMContentLoaded", () => {
  setupOpeningPour();
  listenAuthState();
  renderHomepageProductSections();
  renderProducts("all");
  setupFilters();
  setupDraggableCarousel();
  setupScrollChocolate();
  setupScrollObserver();
  setupLuxuryEffects();
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
});
