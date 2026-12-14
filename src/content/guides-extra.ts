import { COMMON_SOURCES as S } from "./types";
import type { Guide } from "./guides";

/**
 * Second batch of guides (December 2026). Same shape as GUIDES in ./guides;
 * appended to that list there. Every number in a worked example is reproducible
 * with the linked calculator.
 */
export const EXTRA_GUIDES: Guide[] = [
  {
    slug: "how-thick-should-a-concrete-slab-be",
    title: "How Thick Should a Concrete Slab Be?",
    metaTitle: "How Thick Should a Concrete Slab Be? Patios, Sheds & Driveways",
    description:
      "Typical slab thicknesses for patios, shed bases, garage floors and driveways, what thickness does to your concrete order, and what goes underneath the slab.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Most light-duty slabs are about 4 in (100 mm) thick and slabs that carry cars are usually 5–6 in (125–150 mm). Every extra inch adds 25 % to a 4 in pour, so measure thickness carefully.",
    sections: [
      {
        heading: "Why thickness matters more than you think",
        paragraphs: [
          "When people estimate concrete they spend a lot of time on length and width and very little on thickness. Yet thickness is the dimension most likely to change on the day of the pour. Ground that was dug by hand is rarely flat, formwork boards are not always set level, and a slab specified as 4 in thick often ends up averaging 4½ in or more. Because the volume is directly proportional to thickness, that half-inch adds 12.5 % to the order — on a large patio, easily the difference between having enough concrete and running short with half the slab finished.",
          "Thickness also decides how much load the slab can carry. A thin slab under a car will crack long before the same slab under a garden bench. The figures below are the ones you will see quoted most often for residential work, but they are starting points rather than a specification. Local building codes, soil conditions, frost depth and whether the slab is reinforced all affect the right answer, and anything structural — a garage floor, a slab supporting walls, a driveway for heavy vehicles — should be checked against local rules or with a professional.",
        ],
      },
      {
        heading: "Commonly quoted thicknesses",
        table: {
          head: ["Use", "Typical thickness", "Notes"],
          rows: [
            ["Garden path, walkway", "4 in (100 mm)", "Foot traffic only"],
            ["Patio, hot-tub pad (check the tub's requirements)", "4 in (100 mm)", "Some hot-tub makers ask for more"],
            ["Garden shed base", "4 in (100 mm)", "Thicker edges if the shed is heavy"],
            ["Driveway for cars", "5–6 in (125–150 mm)", "Usually reinforced; thicker at the apron"],
            ["Garage floor", "4–6 in (100–150 mm)", "Set by local code in many areas"],
            ["Heavy vehicles, RVs, workshop machinery", "6 in (150 mm) +", "Get an engineer's specification"],
          ],
        },
        paragraphs: [
          "These numbers assume a properly prepared, compacted base. A thicker slab on poorly compacted soil can still crack, because the problem is not the concrete but the ground moving underneath it.",
        ],
      },
      {
        heading: "What each extra inch costs in concrete",
        paragraphs: [
          "The table shows how much concrete 100 ft² (or 10 m²) of slab needs at different thicknesses, before any waste allowance. Use it to sense-check a quote or to see what upgrading from a 4 in to a 6 in driveway really means.",
        ],
        table: {
          head: ["Thickness", "Per 100 ft²", "Per 10 m²"],
          rows: [
            ["4 in / 100 mm", "33.3 ft³ = 1.23 yd³", "1.00 m³"],
            ["5 in / 125 mm", "41.7 ft³ = 1.54 yd³", "1.25 m³"],
            ["6 in / 150 mm", "50.0 ft³ = 1.85 yd³", "1.50 m³"],
          ],
        },
        formula: "Volume (ft³) = area (ft²) × thickness (in) ÷ 12     Volume (yd³) = ft³ ÷ 27",
      },
      {
        heading: "What goes underneath",
        paragraphs: [
          "Most slabs sit on a layer of compacted granular fill — crushed stone with fines, often called road base, crusher run, ABC stone or, in the UK, MOT Type 1. A layer of around 4 in (100 mm) is common for patios and paths, and deeper bases are used on soft or clay soils and under driveways. The base spreads the load, gives a flat surface to pour onto and reduces the risk of the slab settling unevenly.",
          "Order the base material separately: it is a gravel calculation, not a concrete one, and crushed stone compacts, so you need more loose material than the finished depth suggests. Some slabs also get a vapour barrier (polyethylene sheet) between the base and the concrete, especially inside buildings, and most driveways and garage floors include steel mesh or rebar. Reinforcement takes up a negligible volume, so you do not need to subtract it from your concrete order.",
        ],
      },
      {
        heading: "Thickened edges and footings",
        paragraphs: [
          "Many slabs are thicker around the perimeter than in the middle — a thickened edge or turned-down edge — to stiffen the slab where it is most likely to crack. If yours has one, calculate it as a separate strip: the perimeter length × the extra width × the extra depth, and add it to the main slab volume. Forgetting thickened edges is one of the most common reasons a pour comes up short.",
        ],
      },
      {
        heading: "Worked example: a driveway extension",
        list: [
          "Extension 10 ft × 24 ft at 5 in thick.",
          "Area: 10 × 24 = 240 ft².",
          "Volume: 240 × 5 ÷ 12 = 100 ft³.",
          "Cubic yards: 100 ÷ 27 = 3.70 yd³.",
          "With a 10 % allowance for uneven ground and spillage: 3.70 × 1.10 = 4.07 yd³ — order about 4¼ yd³ from a ready-mix supplier, or confirm their ordering increments.",
          "Metric equivalent: 3.05 m × 7.32 m × 0.127 m ≈ 2.83 m³, or about 3.1 m³ with 10 %.",
        ],
      },
      {
        heading: "Measuring thickness properly",
        list: [
          "Set a string line across the top of the formwork and measure down to the base every few feet.",
          "Average the measurements, then use the average — not the nominal thickness — in the calculator.",
          "Re-check after compacting the base: compaction often lowers it by more than expected.",
          "Where the base dips, either fill and compact it or accept the extra concrete and add it to your order.",
        ],
      },
    ],
    calculators: ["concrete-slab-calculator", "concrete-calculator", "gravel-calculator", "cubic-yard-calculator"],
    sources: [S.aci, S.pca, S.icc, S.ukBuildingRegs, S.nistConversion],
  },
  {
    slug: "bagged-concrete-vs-ready-mix",
    title: "Bagged Concrete vs Ready-Mix: Which Should You Use?",
    metaTitle: "Bagged Concrete vs Ready-Mix — Bags per Yard & Break-Even",
    description:
      "How many bags make a cubic yard, how much the bags weigh, when ready-mix delivery is worth it, and how to compare the real cost of both for your project.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "It takes about 45 bags of 80 lb concrete to make one cubic yard. Small jobs suit bags; once you need more than roughly a cubic yard, ready-mix is often easier and can be cheaper — but compare local prices.",
    sections: [
      {
        heading: "The two options",
        paragraphs: [
          "Bagged concrete is a dry, pre-blended mix of cement, sand and gravel that you mix with water yourself, by hand or in a small mixer. Ready-mix concrete is batched at a plant and delivered in a truck, already mixed, to be placed straight into your forms. Both produce the same material in principle; the differences are in cost, labour, time and how much control you have over the pour.",
          "The right choice depends mostly on volume. For a few fence posts or a small step, bags are the obvious answer. For a driveway, nobody in their right mind mixes a hundred bags by hand. The awkward middle ground — roughly half a yard to two yards — is where it pays to do the sums.",
        ],
      },
      {
        heading: "How many bags make a cubic yard",
        paragraphs: [
          "Manufacturers print the yield on each bag. The figures below are the commonly published yields for standard concrete mixes in the US; always check the bag you are actually buying, because yields differ between products and between countries.",
        ],
        table: {
          head: ["Bag size", "Approx. yield", "Bags per cubic yard", "Total weight per yd³"],
          rows: [
            ["40 lb", "0.30 ft³", "90", "3,600 lb"],
            ["60 lb", "0.45 ft³", "60", "3,600 lb"],
            ["80 lb", "0.60 ft³", "45", "3,600 lb"],
          ],
        },
        formula: "Bags = ⌈ volume (ft³) ÷ yield per bag (ft³) ⌉",
      },
      {
        heading: "The hidden costs of bags",
        list: [
          "Weight: one cubic yard of bagged concrete is roughly 1.8 US tons of bags to load, carry and lift. Check what your vehicle and trailer can safely carry.",
          "Time: hand-mixing an 80 lb bag takes several minutes. A cubic yard in a small drum mixer is a long, hard day for two people.",
          "Cold joints: if a slab is mixed and placed in batches over many hours, earlier concrete starts to set before later concrete arrives, which can leave weak joints.",
          "Consistency: every batch is mixed by eye, so water content — and therefore strength — varies.",
        ],
      },
      {
        heading: "The hidden costs of ready-mix",
        list: [
          "Minimum orders and short-load fees: many suppliers charge extra for loads below a set volume.",
          "Delivery and waiting time: the truck usually has a fixed time to discharge; extra time is charged.",
          "Access: the truck needs to get close to the pour, or you need a pump or a team with wheelbarrows.",
          "Everything must be ready: forms, reinforcement and helpers have to be in place before the truck arrives, because the concrete will not wait.",
        ],
      },
      {
        heading: "Finding the break-even point",
        paragraphs: [
          "Because bag and delivery prices vary so much by region, there is no universal break-even volume. Many DIYers find the crossover somewhere around one cubic yard (about 0.75 m³), but the only reliable way is to price your own job. Get a delivered price for the volume you need, including any short-load fee, and compare it with the bag price multiplied by the number of bags. Then add the things that are not on either invoice: mixer hire, fuel, your time and the risk of a cold joint.",
          "The concrete bag calculator does the bag count for you and accepts your local bag price; the cubic yard calculator gives the volume to quote to a ready-mix supplier.",
        ],
      },
      {
        heading: "Worked example: a 1.5 cubic yard patio",
        list: [
          "Volume needed: 1.5 yd³ × 27 = 40.5 ft³.",
          "80 lb bags at 0.60 ft³: 40.5 ÷ 0.60 = 67.5 → 68 bags.",
          "Weight: 68 × 80 lb = 5,440 lb (about 2.5 tonnes) to transport and mix.",
          "With a 10 % allowance: 40.5 × 1.10 = 44.6 ft³ → 75 bags.",
          "At this size most people would at least get a ready-mix quote before committing to 75 bags.",
        ],
      },
      {
        heading: "Safety when mixing your own",
        paragraphs: [
          "Wet cement is alkaline and can cause serious skin burns, and cutting or mixing dry material releases dust that can contain crystalline silica. Wear waterproof gloves, long sleeves, eye protection and suitable respiratory protection when handling dry mix, and wash skin promptly if wet concrete gets inside your gloves or boots.",
        ],
      },
    ],
    calculators: ["concrete-bag-calculator", "cubic-yard-calculator", "concrete-calculator"],
    sources: [S.quikrete, S.sakrete, S.pca, S.hseSilica],
  },
  {
    slug: "how-much-concrete-for-fence-posts",
    title: "How Much Concrete Do You Need for Fence Posts?",
    metaTitle: "Concrete for Fence Posts — Bags per Post Calculator Guide",
    description:
      "Work out the concrete for a post hole by subtracting the post from the hole, choose a sensible hole size, and see how many bags a whole fence needs.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Concrete per post = volume of the round hole − volume of the post inside it. A 10 in hole 30 in deep around a 4×4 post takes about 1.15 ft³, or two 80 lb bags.",
    sections: [
      {
        heading: "Why fence posts are easy to over-order",
        paragraphs: [
          "Fence posts are one of the most common DIY concrete jobs, and one of the easiest to get wrong in both directions. Many people simply guess two bags per post and end up with a garage full of leftovers or, on bigger holes, a fence line that stops halfway. The calculation is not difficult: a post hole is a cylinder, and the post takes up part of it. Work out the cylinder, subtract the post, multiply by the number of posts, and convert to bags.",
        ],
        formula: "Concrete per hole = π × (hole diameter ÷ 2)² × depth − post width × post depth × depth",
      },
      {
        heading: "Choosing the hole size",
        paragraphs: [
          "A rule of thumb you will see often is a hole about three times the width of the post, and deep enough to bury roughly a third to a half of the post's above-ground height. Where the ground freezes, the bottom of the hole should normally go below the local frost depth so that frost heave does not lift the post. Taller fences, gates and windy sites need bigger, deeper holes. Treat these as starting points and follow local practice or the fence manufacturer's instructions.",
          "Remember that lumber is sold by nominal size. A 4×4 post actually measures about 3½ × 3½ in (89 × 89 mm), and that is the size to subtract.",
        ],
        table: {
          head: ["Post (nominal)", "Actual size", "Typical hole diameter"],
          rows: [
            ["4×4", "3½ × 3½ in (89 mm)", "10–12 in (250–300 mm)"],
            ["6×6", "5½ × 5½ in (140 mm)", "16–18 in (400–450 mm)"],
            ["Round 3 in steel post", "3 in (76 mm)", "8–10 in (200–250 mm)"],
          ],
        },
      },
      {
        heading: "Gravel at the bottom",
        paragraphs: [
          "Many installers put a few inches of gravel in the bottom of each hole so water can drain away from the end grain of a timber post. If you do this, the concrete only fills the hole above the gravel, so use the depth of concrete — not the total hole depth — in your calculation. Some people also slope the top of the concrete away from the post, or stop it just below ground level and backfill with soil, so rainwater runs off rather than pooling against the wood.",
        ],
      },
      {
        heading: "Worked example: a 10-post fence",
        list: [
          "Hole: 10 in diameter (radius 5 in), concrete depth 30 in. Post: 4×4 (3½ × 3½ in actual).",
          "Hole volume: π × 5² × 30 = 2,356 in³.",
          "Post volume inside the concrete: 3.5 × 3.5 × 30 = 367.5 in³.",
          "Concrete per post: 2,356 − 367.5 = 1,989 in³ ÷ 1,728 = 1.15 ft³.",
          "Ten posts: 11.5 ft³. In 80 lb bags at 0.60 ft³ each: 11.5 ÷ 0.60 = 19.2 → 20 bags.",
          "Add a spare bag or two for holes that came out wider than planned.",
        ],
      },
      {
        heading: "Wet mix or dry-poured?",
        paragraphs: [
          "Some products are designed to be poured dry into the hole around the post and then soaked with water; others need to be mixed first. Fast-setting post mixes usually have a different yield from standard concrete, so read the bag and put its yield into the concrete bag calculator rather than assuming 0.60 ft³ per 80 lb.",
        ],
      },
      {
        heading: "Checklist before you pour",
        list: [
          "Call before you dig: locate buried utility lines first.",
          "Set and brace each post plumb before adding concrete.",
          "Measure a couple of finished holes — augers and spades rarely give the exact diameter.",
          "Buy all the bags at once so you are not driving back mid-job.",
        ],
      },
    ],
    calculators: ["concrete-calculator", "concrete-bag-calculator"],
    sources: [S.quikrete, S.sakrete, S.icc, S.nistConversion],
  },
  {
    slug: "choosing-gravel-types",
    title: "Crushed Stone, Pea Gravel or Base? Choosing Gravel for the Job",
    metaTitle: "Types of Gravel Explained — Base, Crushed Stone & Pea Gravel",
    description:
      "Which gravel to use for driveways, paths, drainage and patios, how much a cubic yard weighs, and why compactable base needs extra volume.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Use angular crushed stone with fines for bases that must compact, clean angular stone for drainage, and rounded pea gravel for soft, decorative surfaces. Plan on roughly 1.4 tons per cubic yard, but use your supplier's figure.",
    sections: [
      {
        heading: "Shape matters more than colour",
        paragraphs: [
          "Gravel is sold under dozens of local names, which makes ordering confusing. The property that matters most is the shape of the stones. Crushed stone has sharp, angular faces that lock together when compacted, so it makes a firm, stable surface. Naturally rounded gravel — pea gravel and river rock — rolls against itself, so it never locks up: it stays loose underfoot, drains freely and looks soft, but it moves when you walk or drive on it.",
          "The second property is whether the material contains fines — the dust and small particles produced by crushing. Fines fill the gaps between larger stones and let the material compact almost like a solid layer. Clean stone has the fines washed out, so water passes straight through it.",
        ],
      },
      {
        heading: "Common types and their uses",
        table: {
          head: ["Material", "Also called", "Good for"],
          rows: [
            ["Crushed stone with fines", "Road base, crusher run, ABC, dense grade; MOT Type 1 (UK); road base / crusher dust (AU)", "Bases under paving, slabs and driveways"],
            ["Clean crushed stone (about ¾ in / 20 mm)", "#57 stone, clean stone, drainage aggregate", "Drainage, French drains, driveway top layer"],
            ["Pea gravel (about ⅜ in / 10 mm, rounded)", "Pea shingle (UK)", "Paths with edging, play areas, decorative beds"],
            ["Decomposed granite", "DG, hoggin (similar binding gravel)", "Natural-looking paths that firm up when compacted"],
          ],
        },
      },
      {
        heading: "Weight: tons per cubic yard",
        paragraphs: [
          "Most suppliers sell gravel by weight but you calculate it by volume, so you need a density to convert between the two. Typical dry gravel weighs somewhere around 2,400–3,000 lb per cubic yard (about 1.4–1.8 tonnes per cubic metre), and a planning figure of about 1.4 US tons per cubic yard is common. Wet material, crushed stone with a lot of fines, and dense rock types weigh more. The gravel calculator lets you enter the density your supplier quotes — that is always better than a generic figure.",
        ],
        formula: "Tons = cubic yards × density (tons per yd³)     Tonnes = m³ × density (t/m³)",
      },
      {
        heading: "Allow for compaction",
        paragraphs: [
          "A compactable base settles when you run a plate compactor over it, so a finished 4 in layer needs more than 4 in of loose material. How much more depends on the material and how well it is compacted; adding something in the order of 10–20 % is a common allowance, and your supplier can usually tell you what they see for their product. Clean stone and pea gravel barely compact, so they need little or no allowance beyond normal waste.",
          "Lay thick bases in layers (lifts) of a few inches and compact each one. A single thick layer compacts well at the top and poorly at the bottom.",
        ],
      },
      {
        heading: "Worked example: a crushed-stone path",
        list: [
          "Path 30 ft × 4 ft with a 3 in compacted layer.",
          "Volume: 30 × 4 × 3 ÷ 12 = 30 ft³ = 1.11 yd³.",
          "Add 15 % for compaction: 1.11 × 1.15 = 1.28 yd³.",
          "At 1.4 tons per yd³: 1.28 × 1.4 = 1.79 tons — order about 1.8–2 tons.",
          "Metric: 9.14 m × 1.22 m × 0.076 m = 0.85 m³ → 0.98 m³ with 15 %.",
        ],
      },
      {
        heading: "Edging and fabric",
        paragraphs: [
          "Loose gravel, especially pea gravel, migrates into lawns and beds unless it is held by edging — timber, steel, brick or concrete. A permeable landscape fabric under the gravel separates it from the soil below, reducing the amount that sinks into mud over time and making weeds easier to manage. Neither changes the volume you need, but both affect how long the surface looks good.",
        ],
      },
    ],
    calculators: ["gravel-calculator", "pea-gravel-calculator", "gravel-driveway-calculator", "cubic-yard-calculator"],
    sources: [S.nistConversion, S.nistSp811],
  },
  {
    slug: "how-much-soil-for-a-raised-bed",
    title: "How Much Soil Do I Need for a Raised Bed?",
    metaTitle: "How Much Soil for a Raised Bed? Volume, Bags & Settling",
    description:
      "Calculate soil for raised beds in cubic feet, cubic yards, litres and bags, allow for settling, and decide what mix to fill them with.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Volume = length × width × depth. A 8 × 4 ft bed 12 in deep holds 32 ft³ (about 1.2 yd³ or 0.9 m³) — then add 10–20 % because new soil settles.",
    sections: [
      {
        heading: "Raised beds hold more than they look",
        paragraphs: [
          "A raised bed looks small until you start filling it one bag at a time. An ordinary 8 × 4 ft bed, 12 in deep, needs 32 cubic feet of soil — that is 21 or 22 of the large 1.5 ft³ bags sold at garden centres, or more than a cubic yard delivered loose. Knowing the number before you go shopping saves several trips and a lot of money, because the per-cubic-foot price of bagged soil is usually much higher than bulk.",
        ],
        formula: "Volume (ft³) = length (ft) × width (ft) × depth (in) ÷ 12",
      },
      {
        heading: "Common bed sizes",
        table: {
          head: ["Bed size", "Depth", "Volume", "1.5 ft³ bags", "50 L bags"],
          rows: [
            ["4 × 4 ft", "12 in", "16 ft³ = 0.59 yd³", "11", "10"],
            ["8 × 4 ft", "12 in", "32 ft³ = 1.19 yd³", "22", "19"],
            ["8 × 4 ft", "18 in", "48 ft³ = 1.78 yd³", "32", "28"],
            ["1.2 × 2.4 m", "30 cm", "0.86 m³", "21", "18"],
          ],
        },
        paragraphs: [
          "Bag counts are rounded up and include no settling allowance. 1 ft³ = 28.3 L, so a 50 L bag holds about 1.77 ft³.",
        ],
      },
      {
        heading: "Allow for settling",
        paragraphs: [
          "Freshly filled soil is full of air. Over the first few weeks, watering and gravity settle it, and organic matter keeps breaking down over the season. Gardeners commonly add 10–20 % to the calculated volume, or fill the bed above the rim and expect it to sink. Plan to top up with compost every year; a few inches of compost on the surface replaces what has broken down and feeds the soil at the same time.",
        ],
      },
      {
        heading: "What to fill it with",
        list: [
          "A blend of good topsoil and compost is the usual choice for vegetable beds; many suppliers sell a ready-made raised-bed or vegetable mix.",
          "Pure compost on its own tends to shrink a lot and can be too rich; pure topsoil can be heavy and compact.",
          "For very deep beds, some gardeners fill the bottom with logs, branches or rough organic matter to save soil. This reduces the soil volume but also settles more as it rots.",
          "Avoid soil of unknown origin for food crops; reputable suppliers can tell you where their topsoil comes from.",
        ],
      },
      {
        heading: "Worked example: three vegetable beds",
        list: [
          "Three beds, each 8 × 4 ft and 12 in deep.",
          "One bed: 8 × 4 × 12 ÷ 12 = 32 ft³. Three beds: 96 ft³.",
          "Add 15 % for settling: 96 × 1.15 = 110.4 ft³.",
          "Cubic yards: 110.4 ÷ 27 = 4.09 yd³ — a typical bulk delivery.",
          "In 1.5 ft³ bags it would be 110.4 ÷ 1.5 = 73.6 → 74 bags, which is when bulk delivery starts to look attractive.",
        ],
      },
      {
        heading: "Topsoil for lawns",
        paragraphs: [
          "The same calculation works for levelling a lawn or preparing ground for turf: multiply the area by the depth you want to add. A thin top-dressing to fill hollows might be a fraction of an inch; new ground for turf or seed is often prepared with several inches of topsoil. Use the topsoil calculator with your area and chosen depth and it will convert to yards, cubic metres, weight and bags.",
        ],
      },
    ],
    calculators: ["topsoil-calculator", "cubic-yard-calculator", "mulch-calculator"],
    sources: [S.rhsMulch, S.nistConversion],
  },
  {
    slug: "tile-waste-by-pattern",
    title: "How Much Extra Tile to Buy: Waste by Layout Pattern",
    metaTitle: "Tile Waste Percentage by Pattern — Straight, Diagonal, Herringbone",
    description:
      "How much extra tile to order for straight, offset, diagonal and herringbone layouts, why large tiles waste more, and how many spares to keep.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Allow around 10 % extra for a straight lay, about 15 % for diagonal and 15–20 % for herringbone or complex rooms — and keep a few spare tiles from the same batch.",
    sections: [
      {
        heading: "Why you always need extra",
        paragraphs: [
          "Tile is never installed at exactly the area of the room. Tiles are cut at every wall, around door frames, pipes and toilets, and some break during cutting or arrive chipped. Offcuts can sometimes be reused on the opposite side of the room, but often they cannot. The waste allowance covers all of that, and the right percentage depends mainly on the layout pattern and the shape of the room.",
          "Running short is worse than over-buying. Tiles are made in batches (lots), and a later batch can differ slightly in shade or size. Ordering everything at once, with a sensible allowance, keeps the whole floor from the same lot.",
        ],
      },
      {
        heading: "Typical allowances",
        table: {
          head: ["Layout", "Typical extra", "Why"],
          rows: [
            ["Straight grid, simple rectangular room", "10 %", "Cuts at the edges only"],
            ["Offset / brick bond", "10–15 %", "More part tiles at the ends of rows"],
            ["Diagonal (45°)", "15 %", "Triangular cuts along every wall"],
            ["Herringbone, chevron", "15–20 %", "Angled cuts at every edge"],
            ["Small or irregular rooms, many obstacles", "add 5 % more", "Proportionally more cuts"],
          ],
        },
        paragraphs: [
          "These are planning figures widely used in the trade, not rules. An experienced tiler laying a simple room may need less; a first-time DIYer usually needs more.",
        ],
      },
      {
        heading: "Large-format tiles",
        paragraphs: [
          "Large tiles — 24 in (600 mm) and bigger — often waste more, not less. Each cut tile is a large proportion of a box, and an offcut from a big tile may not fit anywhere else. Large tiles also need flatter floors and are easier to break while handling. If you are using large-format tile in a small room, lay the pattern out on paper or in the calculator before ordering.",
        ],
      },
      {
        heading: "Worked example: a 12 × 10 ft kitchen",
        list: [
          "Floor area: 12 × 10 = 120 ft².",
          "Tile: 12 × 24 in, sold in boxes of 6 covering 12 ft².",
          "Straight lay with 10 %: 120 × 1.10 = 132 ft² → 132 ÷ 12 = 11 boxes.",
          "Diagonal with 15 %: 138 ft² → 11.5 → 12 boxes.",
          "Herringbone with 20 %: 144 ft² → 12 boxes, and buy a thirteenth if the room has an island or awkward corners.",
        ],
      },
      {
        heading: "Keep spares",
        paragraphs: [
          "Keep at least a few whole tiles after the job is done — many installers suggest a box, or around 2–3 % of the order. If a tile cracks years later, the original product may be discontinued, and a spare from the same batch is the only perfect match. Write the product name, batch number and shade code on the box.",
        ],
      },
      {
        heading: "Walls and showers",
        paragraphs: [
          "Calculate each wall separately (width × height) and subtract windows and doors larger than a few tiles. Showers have niches, benches and edge trims that add cuts, so a 15 % allowance is often more realistic than 10 %. The shower tile calculator handles the walls and floor of a shower together.",
        ],
      },
    ],
    calculators: ["tile-calculator", "shower-tile-calculator", "flooring-waste-calculator", "grout-calculator"],
    sources: [S.tcna, S.nistConversion],
  },
  {
    slug: "how-much-grout-do-i-need",
    title: "How Much Grout Do I Need?",
    metaTitle: "How Much Grout Do I Need? Formula & Examples by Tile Size",
    description:
      "The grout formula explained, why small tiles and mosaics use far more grout, and a worked example in litres and kilograms.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Grout volume = area × joint length per unit area × joint width × joint depth, where joint length per unit area = (tile length + tile width) ÷ (tile length × tile width). Smaller tiles mean much more grout.",
    sections: [
      {
        heading: "Grout depends on the joints, not the floor",
        paragraphs: [
          "Unlike tile or adhesive, the amount of grout you need is not set by the floor area alone. It depends on how many metres (or feet) of joint there are, and how wide and deep each joint is. Two floors of the same size can need very different amounts: a floor of small mosaic tiles has many times more joint length than the same floor in large tiles.",
        ],
        formula: "Joint length per m² = (L + W) ÷ (L × W)     Grout volume = area × joint length per m² × joint width × joint depth",
      },
      {
        heading: "Where the formula comes from",
        paragraphs: [
          "Picture one tile with its share of the joints: one joint running along its length and one along its width. Each tile therefore brings L + W of joint, and there are 1 ÷ (L × W) tiles per square metre. Multiply the two and you get the joint length per square metre. Multiply by the joint width and the joint depth — normally the tile thickness — to get the volume of grout per square metre.",
        ],
      },
      {
        heading: "Joint length by tile size",
        table: {
          head: ["Tile size", "Joint length per m²", "Relative grout use"],
          rows: [
            ["600 × 600 mm", "3.3 m", "0.7×"],
            ["300 × 600 mm", "5.0 m", "1× (reference)"],
            ["300 × 300 mm", "6.7 m", "1.3×"],
            ["100 × 100 mm", "20 m", "4×"],
            ["50 × 50 mm mosaic", "40 m", "8×"],
          ],
        },
        paragraphs: ["Same joint width and depth assumed. Mosaics are often thinner, which offsets part of the difference."],
      },
      {
        heading: "Worked example: 10 m² of 300 × 600 mm tile",
        list: [
          "Joint length: (0.3 + 0.6) ÷ (0.3 × 0.6) = 0.9 ÷ 0.18 = 5 m per m².",
          "Joint 3 mm wide and 9 mm deep: 5 × 0.003 × 0.009 = 0.000135 m³ = 0.135 L per m².",
          "For 10 m²: 1.35 L of filled joint.",
          "Grout density varies by product; at 1.8 kg per litre that is about 2.4 kg, or 2.7 kg with 10 % waste.",
          "The same floor in 100 × 100 mm tiles 6 mm thick with 2 mm joints: 20 × 0.002 × 0.006 × 10 = 2.4 L — almost twice as much despite thinner joints.",
        ],
      },
      {
        heading: "Use the manufacturer's data",
        paragraphs: [
          "Grout bags and data sheets usually state either a density or a coverage table. Coverage tables are worked out with the same formula, so they are a good cross-check. Epoxy grouts and cement grouts have different densities, and sanded grouts differ from unsanded ones, so always use the figure for the product you are buying. The grout calculator lets you enter the density directly.",
          "Joint width is often set by the tile: rectified tiles can take narrow joints, while handmade or uneven tiles need wider ones. Check the tile manufacturer's recommendation and the relevant installation standards before choosing a joint width.",
        ],
      },
    ],
    calculators: ["grout-calculator", "tile-calculator", "shower-tile-calculator"],
    sources: [S.tcna, S.nistSp811],
  },
  {
    slug: "how-much-extra-flooring-to-buy",
    title: "How Much Extra Flooring Should You Buy?",
    metaTitle: "Flooring Waste Factor — How Much Extra Laminate, Vinyl or Wood",
    description:
      "Waste allowances for laminate, vinyl plank, engineered and solid wood, how to measure rooms with closets and alcoves, and how to round to whole boxes.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Allow about 5–10 % extra for straight-laid planks in a simple room, 10–15 % for diagonal layouts or rooms with many corners, and more for herringbone. Then round up to whole boxes.",
    sections: [
      {
        heading: "Measure first, then add waste",
        paragraphs: [
          "Measure every space that will receive the same floor — the main room, closets, alcoves and the strip under door openings — and add the areas together. Measure to the wall, not to the skirting board or baseboard, because the flooring runs underneath it with an expansion gap. Split L-shaped rooms into rectangles. Only after you have the true area do you add the waste allowance.",
        ],
        formula: "Boxes = ⌈ area × (1 + waste %) ÷ coverage per box ⌉",
      },
      {
        heading: "Typical waste allowances",
        table: {
          head: ["Material and layout", "Typical extra"],
          rows: [
            ["Laminate or vinyl plank, straight lay, simple room", "5–10 %"],
            ["Engineered wood, straight lay", "7–10 %"],
            ["Solid hardwood (grade defects, colour selection)", "10–15 %"],
            ["Any plank laid diagonally", "10–15 %"],
            ["Herringbone or chevron", "15 % or more"],
          ],
        },
        paragraphs: [
          "Click-lock planks can often start each new row with the offcut from the previous row, which keeps waste low in straight layouts. Diagonal and patterned layouts break that chain and waste more. Lower-grade solid wood includes more knots and defects that you may want to cut out, so it needs a bigger allowance.",
        ],
      },
      {
        heading: "Worked example: a bedroom with a closet",
        list: [
          "Bedroom 14 × 12 ft = 168 ft²; closet 6 × 2 ft = 12 ft². Total 180 ft².",
          "Laminate at 20 ft² per box, straight lay with 7 %: 180 × 1.07 = 192.6 ft² → 9.6 → 10 boxes.",
          "The same floor laid diagonally with 12 %: 201.6 ft² → 10.1 → 11 boxes.",
          "Metric: 16.7 m² at 2.2 m² per box with 7 %: 17.9 m² → 8.1 → 9 boxes.",
        ],
      },
      {
        heading: "Before you order",
        list: [
          "Buy all boxes from the same production batch where possible; colour can vary between batches.",
          "Many products need to acclimatise in the room for a period before installation — check the instructions.",
          "Underlay or underlayment is calculated on the floor area without the plank waste, plus a little for overlaps.",
          "Keep one unopened box for repairs if the budget allows.",
        ],
      },
      {
        heading: "Transitions and stairs",
        paragraphs: [
          "Thresholds, reducers and stair nosings are sold by length, not area. Measure each doorway and the width of each stair separately. Stairs consume flooring quickly because every tread and riser is a separate cut piece; if you are flooring stairs, calculate them as their own job rather than adding them to the room area.",
        ],
      },
    ],
    calculators: ["flooring-waste-calculator", "tile-calculator"],
    sources: [S.nistConversion, S.woodHandbook],
  },
  {
    slug: "roofing-squares-bundles-pitch-factor",
    title: "Roofing Squares, Bundles and Pitch Factors Explained",
    metaTitle: "Roofing Squares & Pitch Factor Table — How to Measure a Roof",
    description:
      "What a roofing square is, how to turn a building footprint into sloped roof area with a pitch factor, and how many shingle bundles to order.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "One roofing square = 100 ft². Sloped roof area = plan area (including overhangs) × pitch factor. Many asphalt shingles come at 3 bundles per square — check the wrapper.",
    sections: [
      {
        heading: "The language of roofing",
        paragraphs: [
          "Roofers in North America measure roofs in squares. One square is 100 square feet (about 9.29 m²) of roof surface. Materials are priced and packed around that unit: many asphalt shingles are packed so that three bundles cover one square, although some heavier architectural shingles need four or more. Underlayment rolls, ice-and-water membrane and labour are often quoted per square as well.",
          "Pitch describes how steep the roof is, written as the rise in inches for every 12 in of horizontal run. A 6/12 roof rises 6 in for every foot it runs. The steeper the roof, the more surface area it has for the same footprint.",
        ],
      },
      {
        heading: "Pitch factors",
        paragraphs: [
          "The pitch factor (or slope multiplier) converts flat plan area into true sloped area. It comes straight from Pythagoras: the sloped length of a rafter for each foot of run is √(12² + rise²) ÷ 12.",
        ],
        formula: "Pitch factor = √(1 + (rise ÷ 12)²)     Roof area = plan area × pitch factor",
        table: {
          head: ["Pitch", "Angle", "Pitch factor"],
          rows: [
            ["3/12", "14.0°", "1.031"],
            ["4/12", "18.4°", "1.054"],
            ["6/12", "26.6°", "1.118"],
            ["8/12", "33.7°", "1.202"],
            ["10/12", "39.8°", "1.302"],
            ["12/12", "45.0°", "1.414"],
          ],
        },
      },
      {
        heading: "Measuring the plan area",
        paragraphs: [
          "You do not need to climb onto the roof to estimate it. Measure the building footprint from the ground, add the eaves and gable overhangs on each side, and multiply length by width. For a simple gable or hip roof where every plane has the same pitch, plan area × pitch factor gives the total sloped area. Roofs with different pitches on different sections should be split up and calculated section by section.",
        ],
      },
      {
        heading: "Worked example: a hip roof",
        list: [
          "Footprint 28 × 36 ft with a 1 ft overhang all round → 30 × 38 ft = 1,140 ft² plan area.",
          "Pitch 8/12, factor 1.202: 1,140 × 1.202 = 1,370 ft² of roof.",
          "Hip roofs need more cutting; with 15 % waste: 1,370 × 1.15 = 1,576 ft² = 15.8 squares.",
          "At 3 bundles per square: 15.8 × 3 = 47.3 → 48 bundles.",
          "Ridge and hip cap shingles, starter strip and drip edge are bought separately by length.",
        ],
      },
      {
        heading: "Safety first",
        paragraphs: [
          "Working on a roof is dangerous. Falls from height are one of the leading causes of serious injury in construction. Take measurements from the ground or from plans where you can, and leave work on steep or high roofs to people with the right equipment and training.",
        ],
      },
    ],
    calculators: ["roof-area-calculator", "roof-pitch-calculator"],
    sources: [S.arma, S.icc, S.nistConversion],
  },
  {
    slug: "board-feet-and-lumber-sizes",
    title: "Board Feet Explained, With Nominal and Actual Lumber Sizes",
    metaTitle: "Board Foot Formula & Nominal vs Actual Lumber Sizes",
    description:
      "How to calculate board feet, why a 2×4 is not 2 in by 4 in, how hardwood thickness is described in quarters, and how much extra to buy for defects.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Board feet = thickness (in) × width (in) × length (ft) ÷ 12. Softwood dimensional lumber is sold by nominal size; rough hardwood is sold by board foot using its thickness in quarters (4/4, 8/4…).",
    sections: [
      {
        heading: "What a board foot is",
        paragraphs: [
          "A board foot is a volume: a piece of wood 1 in thick, 12 in wide and 12 in long, or 144 cubic inches (about 2.36 litres). Hardwood lumberyards in North America price rough-sawn wood by the board foot, so to compare prices or plan a project you need to convert your cut list into board feet.",
        ],
        formula: "Board feet = thickness (in) × width (in) × length (ft) ÷ 12",
      },
      {
        heading: "Nominal and actual softwood sizes",
        paragraphs: [
          "Softwood framing lumber is named by its rough-sawn size before drying and planing. A 2×4 is actually about 1½ × 3½ in once it reaches the store. This matters every time you add up widths or subtract a post from a hole, so always use actual dimensions for layout and nominal dimensions only when a supplier prices by nominal board feet.",
        ],
        table: {
          head: ["Nominal", "Actual (in)", "Actual (mm, approx.)"],
          rows: [
            ["1×4", "¾ × 3½", "19 × 89"],
            ["1×6", "¾ × 5½", "19 × 140"],
            ["2×4", "1½ × 3½", "38 × 89"],
            ["2×6", "1½ × 5½", "38 × 140"],
            ["4×4", "3½ × 3½", "89 × 89"],
          ],
        },
      },
      {
        heading: "Hardwood quarters",
        paragraphs: [
          "Rough hardwood thickness is given in quarters of an inch: 4/4 (\"four quarter\") is roughly 1 in thick, 6/4 is 1½ in, 8/4 is 2 in. The board-foot calculation uses that rough thickness. After planing, a 4/4 board typically ends up around ¾ to ⅞ in thick, so if your project needs a finished 1 in thickness you will need to buy 5/4 or thicker stock.",
          "Rough boards also come in random widths and lengths, so you buy what is on the rack and cut your parts from it. That is why hardwood projects need a generous allowance for defects such as knots, splits, wane and checks; 15–30 % extra is a common planning range, depending on the grade you buy.",
        ],
      },
      {
        heading: "Worked examples",
        list: [
          "One 8/4 walnut board, 7 in wide and 8 ft long: 2 × 7 × 8 ÷ 12 = 9.33 board feet. At $12 per board foot that is $112.",
          "Ten 2×4×8 studs priced by nominal board foot: 2 × 4 × 8 ÷ 12 = 5.33 BF each, 53.3 BF in total.",
          "A table top needing 20 BF of finished parts, bought as rough lumber with a 25 % allowance: 20 × 1.25 = 25 BF.",
          "Metric check: 9.33 BF × 2.36 L = 22 L, or 0.022 m³.",
        ],
      },
      {
        heading: "Moisture and movement",
        paragraphs: [
          "Wood shrinks and swells across its width as its moisture content changes, much more than along its length. Buy wood that has been dried for indoor use if it is going into furniture, let it sit in the workshop before final machining, and design joints that allow for seasonal movement. The USDA Forest Products Laboratory's Wood Handbook is a free, detailed reference on how different species behave.",
        ],
      },
    ],
    calculators: ["board-foot-calculator", "board-and-batten-calculator"],
    sources: [S.nhla, S.woodHandbook, S.nistConversion],
  },
  {
    slug: "board-and-batten-spacing",
    title: "Board and Batten Spacing: How to Lay Out an Even Wall",
    metaTitle: "Board and Batten Spacing — Layout Formula & Worked Example",
    description:
      "How to space battens evenly across a wall, the layout formula, how many boards to buy, and practical tips for accent walls and exterior siding.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Choose a target gap, work out how many gaps fit across the wall, round to a whole number, and then recalculate the exact gap so the battens finish evenly at both ends.",
    sections: [
      {
        heading: "The problem with a fixed spacing",
        paragraphs: [
          "Most board and batten walls look best when there is a batten at each end and every gap between battens is identical. If you simply start at one corner and step across the wall at, say, 16 in, the last gap will almost never come out at 16 in — you will end up with a narrow sliver of wall next to the corner. The fix is to treat your spacing as a target and let the arithmetic adjust it slightly so it divides the wall evenly.",
        ],
        formula: "Gaps = round((W − b) ÷ (s + b))     Battens = gaps + 1     Actual gap = (W − battens × b) ÷ gaps",
      },
      {
        heading: "What the letters mean",
        list: [
          "W is the wall width, measured where the battens will go.",
          "b is the actual width of one batten (a nominal 1×3 is about 2½ in).",
          "s is the gap you would like between battens.",
          "The result gives a batten at each end and equal gaps in between.",
        ],
      },
      {
        heading: "Worked example: a 12 ft accent wall",
        list: [
          "Wall width 144 in, battens 2½ in wide, target gap 16 in.",
          "Gaps: (144 − 2.5) ÷ (16 + 2.5) = 141.5 ÷ 18.5 = 7.65 → 8 gaps.",
          "Battens: 8 + 1 = 9.",
          "Actual gap: (144 − 9 × 2.5) ÷ 8 = 121.5 ÷ 8 = 15.19 in (about 15 3/16 in).",
          "For an 8 ft high wall with 8 ft stock that is 9 vertical battens, plus a top rail and any horizontal rails — add 10 % for mistakes and bad boards.",
        ],
      },
      {
        heading: "Planning around the room",
        list: [
          "Mark the stud positions before you start, so you know where battens can be nailed into framing and where you need construction adhesive.",
          "Outlets and switches: plan the layout so battens do not land on top of them, or fit box extenders.",
          "Windows and doors: decide whether they are the reference point. Sometimes centring the layout on a window looks better than starting from the corner.",
          "Uneven walls: check the corners for plumb; scribe the end battens rather than forcing the gaps to change.",
        ],
      },
      {
        heading: "Interior or exterior?",
        paragraphs: [
          "Interior accent walls are usually battens fixed over painted drywall or a panel such as MDF or plywood. Exterior board and batten siding is a weather-resistant cladding system with wide boards and battens over the joints, installed over a weather-resistive barrier and subject to building codes. The spacing maths is the same, but exterior siding should follow the product manufacturer's installation instructions and local code requirements.",
        ],
      },
    ],
    calculators: ["board-and-batten-calculator", "board-foot-calculator"],
    sources: [S.icc, S.woodHandbook, S.nistConversion],
  },
  {
    slug: "how-to-measure-irregular-areas",
    title: "How to Measure Irregular Areas for Any Project",
    metaTitle: "How to Measure Irregular Areas — L-Shapes, Circles & Triangles",
    description:
      "Break any floor, patio or garden bed into rectangles, triangles, circles and trapezoids, add or subtract them, and convert between square feet and square metres.",
    published: "2026-12-14",
    updated: "2026-12-14",
    summary:
      "Split the space into simple shapes, calculate each one, add them up and subtract any holes. Then convert units once, at the end.",
    sections: [
      {
        heading: "Every calculator starts with area",
        paragraphs: [
          "Almost every material estimate — concrete, gravel, mulch, tile, flooring, roofing — begins with an area. Real spaces are rarely perfect rectangles, but any shape you are likely to meet can be broken down into a handful of simple pieces. Get the area right and the rest of the calculation is straightforward; get it wrong and no waste allowance will save you.",
        ],
      },
      {
        heading: "The shapes you need",
        table: {
          head: ["Shape", "Area formula"],
          rows: [
            ["Rectangle", "length × width"],
            ["Triangle", "½ × base × height"],
            ["Circle", "π × radius²"],
            ["Half circle", "½ × π × radius²"],
            ["Trapezoid", "(side a + side b) ÷ 2 × height"],
          ],
        },
      },
      {
        heading: "Step by step",
        list: [
          "Sketch the space on paper, roughly to scale.",
          "Divide it into rectangles first, then use triangles, circles and trapezoids for what is left.",
          "Measure every piece and write the dimensions on the sketch.",
          "Calculate each area and add them up.",
          "Subtract anything that will not be covered: a kitchen island, a fireplace hearth, a tree in the middle of a bed.",
          "Only now convert units if you need to, and only now add the waste allowance.",
        ],
        ordered: true,
      },
      {
        heading: "Worked example: an L-shaped patio with a curved end",
        list: [
          "Main rectangle 20 × 12 ft = 240 ft².",
          "Side extension 8 × 6 ft = 48 ft².",
          "Half circle on the end with a 5 ft radius: ½ × π × 5² = 39.3 ft².",
          "Total: 240 + 48 + 39.3 = 327.3 ft².",
          "In square metres: 327.3 × 0.0929 = 30.4 m².",
          "As concrete at 4 in thick: 327.3 × 4 ÷ 12 = 109.1 ft³ = 4.04 yd³ before waste.",
        ],
      },
      {
        heading: "Long, curving beds",
        paragraphs: [
          "For a border that curves along a fence or path, measure its length along the middle and multiply by its average width. Take the width at several points — say every 5 ft or every metre — and average them. This is accurate enough for mulch, soil and gravel, where you will add an allowance anyway.",
        ],
      },
      {
        heading: "Conversions you will use",
        table: {
          head: ["From", "To", "Multiply by"],
          rows: [
            ["ft²", "m²", "0.0929"],
            ["m²", "ft²", "10.764"],
            ["ft³", "yd³", "÷ 27"],
            ["yd³", "m³", "0.7646"],
            ["m³", "yd³", "1.308"],
            ["in", "mm", "25.4 (exact)"],
          ],
        },
        paragraphs: [
          "The inch has been defined as exactly 25.4 mm since 1959, so these conversions are exact definitions rounded for display, not approximations. All TrueSquare calculators convert units internally, so you can enter imperial or metric and switch at any time.",
        ],
      },
    ],
    calculators: ["concrete-slab-calculator", "tile-calculator", "mulch-calculator", "cubic-yard-calculator"],
    sources: [S.nistConversion, S.nistSp811],
  },
];
