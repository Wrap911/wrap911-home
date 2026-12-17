/* WRAP 911 — full system spec data (vehicles, lessons, workflows, practice, badges, VIDEO_CATALOG) */
(function () {
  if (!window.WRAP911_DATA) window.WRAP911_DATA = {};
window.WRAP911_DATA.vehicles = [
  {
    "id": "van",
    "title": "Van",
    "icon": "🚐",
    "summary": "Deep recesses, sliding doors, roof safety, rear hinges."
  },
  {
    "id": "trailer",
    "title": "Trailer",
    "icon": "🚚",
    "summary": "Rivet rows, roofline, door hinges, panel segmentation."
  },
  {
    "id": "storefront",
    "title": "Storefront/Architectural",
    "icon": "🏪",
    "summary": "Soft-seat recesses, architectural panels, multi-pane, interior wraps."
  },
  {
    "id": "rv-bus",
    "title": "RV/Bus",
    "icon": "🚌",
    "summary": "Tall sides, awnings, ladders, large-panel hang."
  },
  {
    "id": "fleet",
    "title": "Fleet",
    "icon": "🅿️",
    "summary": "Pickups, SUVs, multi-vehicle alignment & QC."
  }
];
window.WRAP911_DATA.certLevels = [
  {
    "id": "l1",
    "title": "L1 Installer Basics",
    "note": "Internal WRAP 911 shop level only — not a brand certification."
  },
  {
    "id": "l2",
    "title": "L2 Commercial Installer",
    "note": "Internal WRAP 911 shop level only — not a brand certification."
  },
  {
    "id": "l3",
    "title": "L3 Fleet Specialist",
    "note": "Internal WRAP 911 shop level only — not a brand certification."
  }
];
window.WRAP911_DATA.brands = [
  "3M",
  "Avery Dennison",
  "BriteLine"
];
window.WRAP911_DATA.trainingLessons = [
  {
    "id": "bt-rollup-door",
    "vehicleId": "rv-bus",
    "title": "Class C RV Panel Walkaround",
    "goal": "Walk a finished RV and log every lift, gap, and stripe break before it leaves.",
    "timeBox": "20 min walkaround (starting target — set your own)",
    "badgeId": "badge-bt-rollup",
    "media": "media/videos/rv-bus/class-c-rv-stripe-walkaround-ford-e-350.jpg",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Walk the finished Class C for panel continuity and stripe registration",
      "Check over-cab, hood, and fender transitions for lift or silvering",
      "Confirm door/hinge cycles before release",
      "Photo QC against shop standard — follow film TDS for any rework heat"
    ],
    "tools": [
      "QC checklist",
      "Camera",
      "Flashlight",
      "Microfiber",
      "Heat per TDS"
    ],
    "commonMistakes": [
      "Calling architectural cubby trim an RV rear",
      "Skipping distance QC on tall Class C sides",
      "Inventing post-heat temps instead of reading TDS"
    ],
    "steps": [
      "Park Class C with safe egress.",
      "Walk front → side → rear for stripe/panel continuity.",
      "Cycle doors; check edges at trim.",
      "Document QC photos for the ticket.",
      "Note any rework per TDS only."
    ],
    "quiz": [
      {
        "q": "On a Class C walkaround, where do you look first for lift?",
        "choices": [
          "Transitions: over-cab, hood and fender edges, door and hinge lines.",
          "Only the flat center of each panel.",
          "Nowhere. Post-heat already locked it."
        ],
        "answer": 0
      },
      {
        "q": "Found a lifted edge on the walkaround. Rework rule?",
        "choices": [
          "Lift, clean, reseat, and heat only per the film TDS.",
          "Torch it down until it glosses.",
          "Leave it. It settles on the road."
        ],
        "answer": 0
      },
      {
        "q": "Why cycle every door during the RV walkaround?",
        "choices": [
          "To catch pinch, binding, and edge peel at seals before release.",
          "To stretch the vinyl tighter.",
          "Doors never need a cycle check."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-1039",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "bt-prep-cleaning",
    "vehicleId": "rv-bus",
    "title": "Prep & Cleaning — Dirt Traps",
    "goal": "A fresh white towel comes back clean. No residue at rivets, seals, or hardware.",
    "timeBox": "20–30 min per side (starting target — set your own)",
    "badgeId": "badge-bt-prep",
    "media": "media/videos/prep/grey-overlay-peel-magenta-base-stack.jpg",
    "mediaType": "photo",
    "practiceId": "prac-recess",
    "keyTechniques": [
      "Degrease top-to-bottom; chase dirt traps at rivets and hardware",
      "Two-cloth IPA finish (mix per the film maker’s cleaning guide) until wipe is clean",
      "Hunt silicone near seals and prior graphics",
      "Do not lay film on wet or oily residue"
    ],
    "tools": [
      "Degreaser approved for paint",
      "IPA (mix per the film maker’s cleaning guide)",
      "Microfiber (wet + dry)",
      "Detail brushes",
      "Plastic razors if needed"
    ],
    "commonMistakes": [
      "Skipping rivet bases and bracket traps",
      "Laying film over awning/seal runoff streaks",
      "Using oily glide products under adhesive"
    ],
    "steps": [
      "Wash/degrease commercial sides and rear.",
      "Detail rivets, channels, door seals, plate pocket.",
      "IPA two-cloth finish; resolve silicone if wipe beads.",
      "Dry fully; then layout.",
      "Spot-check with clean microfiber before hang."
    ],
    "quiz": [
      {
        "q": "Most immediate risk from runoff streaks under hardware?",
        "choices": [
          "Residue that blocks adhesive bond on 3M / Avery Dennison / BriteLine film.",
          "Nothing. Post-heat burns the residue off.",
          "You must switch to calendared film only."
        ],
        "answer": 0
      },
      {
        "q": "Preferred final wipe?",
        "choices": [
          "Two-cloth IPA (mix per the film maker’s cleaning guide): wet then dry until clean.",
          "Dish soap left to air-dry.",
          "Light WD-40 for squeegee glide."
        ],
        "answer": 0
      },
      {
        "q": "When may you apply film?",
        "choices": [
          "When the surface is dry and residue-free, and any fresh paint has cured per the paint maker’s and film TDS guidance.",
          "While IPA is still pooling.",
          "Over visible silicone streaks if you heat harder."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-7694",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-deep-recess",
    "vehicleId": "van",
    "title": "Deep Recess / Liftgate Tuck",
    "goal": "Liftgate recess fed and seated. No bridge over the plate pocket.",
    "timeBox": "40 min per liftgate (starting target — set your own)",
    "badgeId": "badge-van-recess",
    "media": "media/videos/van/rear-vehicle-gate-wrap.jpg",
    "mediaType": "photo",
    "practiceId": "prac-recess",
    "keyTechniques": [
      "Hang the liftgate field before committing the plate recess",
      "Feed film into the license-plate / deep recess — don't leave a permanent bridge",
      "Use soft tools and controlled tension at the pocket",
      "Heat only to pliable per product TDS"
    ],
    "tools": [
      "Foam roller",
      "Padded applicator",
      "Heat gun/torch (TDS)",
      "Soft squeegee"
    ],
    "commonMistakes": [
      "Stretching drum-tight across the plate pocket",
      "Trimming before the recess is seated",
      "Using trailer rivet stills to teach van liftgate recesses"
    ],
    "steps": [
      "Clean liftgate and plate recess.",
      "Hang/glass main rear field.",
      "Feed and tuck the deep recess.",
      "Trim into voids; heat-set per TDS.",
      "Cycle liftgate for QC."
    ],
    "quiz": [
      {
        "q": "Correct next move with bridged film over deep channels?",
        "choices": [
          "Feed into each recess with foam roller/soft pad, air escaping.",
          "Heat until vinyl melts into the channel.",
          "Hard-squeegee tunnels flat in one center stroke."
        ],
        "answer": 0
      },
      {
        "q": "Why avoid bridge-and-stretch across deep corrugations?",
        "choices": [
          "Film recovers later leading to pop-back and lift.",
          "It uses too much heat gun fuel.",
          "Corrugations never need film contact."
        ],
        "answer": 0
      },
      {
        "q": "Heat rule for recesses?",
        "choices": [
          "Follow TDS for the exact film; soften, don't melt.",
          "Always max torch until shiny-melted.",
          "Never use heat on vans."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-0020",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-sliding-door",
    "vehicleId": "van",
    "title": "Sliding Door Alignment",
    "goal": "Bands line up across the slider, door shut and open. Nothing binds in the track.",
    "timeBox": "45 min per side (starting target — set your own)",
    "badgeId": "badge-van-slide",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Keep horizontal bands continuous from fixed panel to slider",
      "Account for door travel gap and seals",
      "Glass flat, redistribute fingers — don't crush print",
      "Cycle door before final edge lock"
    ],
    "tools": [
      "Level / sight line",
      "Hinge tape",
      "Soft squeegee",
      "Knifeless tape"
    ],
    "commonMistakes": [
      "Crooked pattern across slider gap",
      "Film binding in track or weatherstrip",
      "Hard-squeegeeing printed wrinkles into creases"
    ],
    "steps": [
      "Mark horizontal reference across body and door.",
      "Dry-fit graphic; confirm band level with door closed and open.",
      "Install field; manage gap and seal cuts.",
      "Cycle slider; adjust before post-heat.",
      "QC alignment from 10+ feet."
    ],
    "quiz": [
      {
        "q": "Why check horizontal bands across fixed panel and slider?",
        "choices": [
          "Printed graphics broadcast every misalignment across the gap.",
          "Bands only matter on storefronts.",
          "Sliders never get patterned film."
        ],
        "answer": 0
      },
      {
        "q": "How to handle large fingers on patterned film?",
        "choices": [
          "Lift and redistribute tension, then squeegee.",
          "Smash wrinkles flat immediately.",
          "Shrink bottles smaller with aggressive torch heat."
        ],
        "answer": 0
      },
      {
        "q": "When should you cycle the sliding door?",
        "choices": [
          "Before final edge lock / post-heat.",
          "Never — cycling damages adhesive.",
          "Only after the customer drives away."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-697405",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-roof-safety",
    "vehicleId": "rv-bus",
    "title": "RV/Bus Roof & Ladder Safety",
    "goal": "Tall work done from a locked platform, clear floor, two people. No top-cap standing.",
    "timeBox": "10 min setup check before every high hang (starting target — set your own)",
    "badgeId": "badge-van-roof",
    "media": "media/photos/gallery/dusty-rose-gmc-c-pillar-ladder-tuck.jpg",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Stable platform / locked ladder; three points of contact",
      "Clear liner from foot zone",
      "Stage panels from ground when possible",
      "Coordinate around bay traffic"
    ],
    "tools": [
      "Locked ladder or scaffold",
      "Harness per shop policy",
      "Magnets/tape",
      "Second person"
    ],
    "commonMistakes": [
      "Top-cap standing",
      "Climbing with full loose sheet",
      "Ignoring forklift/bay movement"
    ],
    "steps": [
      "Set platform on level ground; clear scraps.",
      "Stage film; climb only to install.",
      "Glass roof flats; feed channels with soft tools.",
      "Post-heat channels and edges per the film TDS; heat tool back on a stable base.",
      "QC footing and film before teardown."
    ],
    "quiz": [
      {
        "q": "On roof-height work, what comes first?",
        "choices": [
          "Stable platform and clear foot zone — then film craft.",
          "Maximum heat before climbing.",
          "Standing on the A-frame top cap."
        ],
        "answer": 0
      },
      {
        "q": "How should large roof panels be handled?",
        "choices": [
          "Stage/hinge from ground; don't climb wrestling loose film.",
          "Carry full panel up the ladder alone every time.",
          "Throw film onto roof and climb after."
        ],
        "answer": 0
      },
      {
        "q": "Where does idle torch/heat gun sit?",
        "choices": [
          "Stable base, clear of liner scraps.",
          "On its side on the roof panel.",
          "Hanging from a ladder rung by the hose."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-8962",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-rear-hinge",
    "vehicleId": "van",
    "title": "Rear Hinge Mapping",
    "goal": "Rear doors registered before the full liner comes off. Hinge cuts planned, not torn.",
    "timeBox": "45 min per door pair (starting target — set your own)",
    "badgeId": "badge-van-hinge",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Dry-fit / hinge complex graphics before full liner peel",
      "Map hinge knuckles and light pockets",
      "Relief cuts early to release bunching",
      "Post-heat edges that see door slam"
    ],
    "tools": [
      "Masking/hinge tape",
      "Fresh blades",
      "Tucking tool",
      "Heat per TDS"
    ],
    "commonMistakes": [
      "Full liner peel before registration confirmed",
      "Cutting after film tears at hinge",
      "Skipping post-heat on hinge-side edges"
    ],
    "steps": [
      "Hinge dry-fit rear doors; confirm registration.",
      "Peel liner in sections; squeegee field.",
      "Cut/tuck hinge line intentionally.",
      "Feed light/plate recesses.",
      "Post-heat and slam-cycle QC."
    ],
    "quiz": [
      {
        "q": "When should you hinge/dry-fit a complex rear graphic?",
        "choices": [
          "Before full liner removal, to confirm registration.",
          "Never — always peel full liner first.",
          "Only after post-heat has locked the film."
        ],
        "answer": 0
      },
      {
        "q": "Why map hinges before cutting?",
        "choices": [
          "So cuts land in knuckles intentionally instead of tearing.",
          "Hinges never affect vinyl.",
          "Mapping replaces the need for IPA prep."
        ],
        "answer": 0
      },
      {
        "q": "After the field is down on hinged doors, why post-heat?",
        "choices": [
          "Helps film stay seated on edges/rivets through slam cycles.",
          "Only to change print color.",
          "Post-heat replaces squeegee work."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-3886",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "sf-wet-install",
    "vehicleId": "storefront",
    "title": "Dry Soft-Seat Recess",
    "goal": "Recess soft-seated. No trapped air, grit, or edge lift.",
    "timeBox": "30 min per recess (starting target — set your own)",
    "badgeId": "badge-sf-wet",
    "media": "media/videos/architectural/gloss-recess-glass-out-yellow-squeegee.jpg",
    "mediaType": "photo",
    "practiceId": "prac-recess",
    "keyTechniques": [
      "Apply by the method in the exact film TDS. 3M Controltac/Comply and Avery Dennison Supreme Wrapping Film are dry-apply.",
      "Soft-seat magenta film into the architectural recess/cubby with a felt squeegee",
      "Chase air to open edges; don't trap air in corners",
      "This is fixture/cubby soft seating — not storefront glass or silicone removal"
    ],
    "tools": [
      "Air-release tool",
      "Felt/soft squeegee",
      "Lint-free towels",
      "Detail brush",
      "Fresh blades for later trim"
    ],
    "commonMistakes": [
      "Writing glass/silicone steps onto a wood cubby photo",
      "Wet-applying an air-release film the TDS says to apply dry",
      "Hard-carding film into a crease before soft-seating"
    ],
    "steps": [
      "Clean the recess/cubby substrate; wipe dry.",
      "Check the film TDS for the application method; air-release wrap films go on dry.",
      "Stage and soft-seat the panel into the recess.",
      "Squeegee on overlapping strokes toward open edges; feed corners, do not bridge.",
      "QC for trapped air, grit, and edge lift."
    ],
    "quiz": [
      {
        "q": "What does this soft-seat recess lesson actually cover?",
        "choices": [
          "Soft-seating film into an architectural cubby/recess — not storefront glass.",
          "Silicone removal from plate glass only.",
          "Outdoor wind staging for tall curtainwall."
        ],
        "answer": 0
      },
      {
        "q": "Squeegee goal when soft-seating a recess?",
        "choices": [
          "Chase air to open edges so the adhesive bonds per the film TDS.",
          "Leave air pockets in the corners to settle overnight.",
          "Never squeegee architectural seats."
        ],
        "answer": 0
      },
      {
        "q": "Can you wet-apply an air-release wrap film into a recess?",
        "choices": [
          "No. Follow the film TDS: 3M Comply and Avery Dennison Supreme Wrapping Film go on dry.",
          "Yes. Fluid always buys more slide time.",
          "Only if you add extra soap to the mix."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-7696",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "sf-perf-film",
    "vehicleId": "storefront",
    "title": "Architectural Panel Hang",
    "goal": "Pattern lines match across panels. Returns seated before any trim.",
    "timeBox": "45 min per panel (starting target — set your own)",
    "badgeId": "badge-sf-perf",
    "media": "media/videos/architectural/architectural-wall-wrap.jpg",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Stage large architectural sheets; peel liner in controlled sections",
      "Register brick/pattern lines across panel seams before glassing",
      "Glass the field, then seat corners and returns with soft tools",
      "Knife-trim edges into reveals — never invent stretch percentages"
    ],
    "tools": [
      "Soft squeegee",
      "Application fluid if TDS allows",
      "Sharp blades",
      "Straightedge / magnets"
    ],
    "commonMistakes": [
      "Letting pattern drift across adjacent panels",
      "Bridging sharp returns instead of seating",
      "Trimming before the field is glassed"
    ],
    "steps": [
      "Survey panel layout and pattern direction.",
      "Clean substrate; stage sheet.",
      "Hang and glass main field.",
      "Seat corners/returns; knife-trim to reveal.",
      "QC pattern continuity and edge adhesion."
    ],
    "quiz": [
      {
        "q": "Why register brick/pattern lines before final glassing?",
        "choices": [
          "So seams and repeats stay continuous across panels",
          "Because heat sets the pattern permanently on contact",
          "Pattern never matters on architectural film"
        ],
        "answer": 0
      },
      {
        "q": "When should you knife-trim architectural edges?",
        "choices": [
          "After the field is seated/glassed into the reveal",
          "While the liner is still fully on",
          "Only after overnight cure regardless of TDS"
        ],
        "answer": 0
      },
      {
        "q": "Best practice for sharp architectural returns?",
        "choices": [
          "Seat film into the return with soft tools — don't leave a bridge",
          "Stretch drum-tight across the corner in one pull",
          "Skip returns; only wrap flat faces"
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-284-wall-graphic-brick-panel-install",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "sf-multipane",
    "vehicleId": "storefront",
    "title": "Cubby / Recess Registration",
    "goal": "Every bay matches the next: same reveal, same edge, same baseline.",
    "timeBox": "15 min survey, then 20 min per bay (starting target — set your own)",
    "badgeId": "badge-sf-multipane",
    "media": "media/videos/architectural/cubbies-compare-magenta-vs-white-liners.jpg",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Compare adjacent cubby bays for liner color and edge consistency",
      "Register floor-to-wall returns bay-to-bay before final lock",
      "Measure each recess — don't assume identical openings",
      "Step-back QC for continuity across the fixture run"
    ],
    "tools": [
      "Tape measure",
      "Straightedge / level",
      "Low-tack tape",
      "Soft squeegee"
    ],
    "commonMistakes": [
      "Calling cubbies storefront panes or mullions",
      "Assuming every bay is the same width/depth",
      "Skipping bay-to-bay edge and color compare"
    ],
    "steps": [
      "Survey every cubby/recess opening; note differences.",
      "Mark shared baselines on returns and floors.",
      "Install bay-by-bay to registration marks.",
      "Trim edges consistently; keep reveals even.",
      "Step-back QC across the fixture — not sidewalk pane claims."
    ],
    "quiz": [
      {
        "q": "Why measure each cubby/recess individually?",
        "choices": [
          "Bay sizes often differ — assumptions skew registration.",
          "All fixture cubbies are always identical.",
          "Measuring replaces cleaning."
        ],
        "answer": 0
      },
      {
        "q": "Best QC for multi-bay cubby lining?",
        "choices": [
          "Step-back compare of liner color, returns, and edge trim across bays.",
          "Only nose-to-vinyl inspection of one bay.",
          "No QC needed on architectural fixtures."
        ],
        "answer": 0
      },
      {
        "q": "What should this lesson NOT claim?",
        "choices": [
          "That the photo shows storefront window panes and mullions.",
          "That bay-to-bay registration matters.",
          "That returns should match across adjacent cubbies."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-7701",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "sf-weather",
    "vehicleId": "storefront",
    "title": "Corner Trim / Edge Finish",
    "goal": "Clean knife line in the crease. No chewed edge. No lift after cool-down.",
    "timeBox": "15 min drill: five corners (starting target — set your own)",
    "badgeId": "badge-sf-weather",
    "media": "media/videos/prep/cutting-vinyl-6.jpg",
    "mediaType": "photo",
    "practiceId": "prac-recess",
    "keyTechniques": [
      "Hand-seat film fully into the interior corner before any knife work",
      "Knife-trim in the crease; remove curled scrap cleanly",
      "Fresh blades — dull blades tear magenta film at corners",
      "Follow product TDS for any post-trim heat lock — never invent temps"
    ],
    "tools": [
      "Fresh snap-off blades",
      "Soft squeegee / hand pressure",
      "TDS sheet",
      "Scrap bin"
    ],
    "commonMistakes": [
      "Trimming before the corner is seated",
      "Writing outdoor weather/cold-glass copy onto a knife-trim photo",
      "Dragging a dull blade that chews the edge"
    ],
    "steps": [
      "Confirm the corner is fully seated by hand/squeegee.",
      "Snap a fresh blade; cut in the crease away from your body.",
      "Remove the curled scrap; inspect for jagged edge.",
      "Touch up seat; heat-lock only per TDS if required.",
      "QC the corner from multiple angles under shop light."
    ],
    "quiz": [
      {
        "q": "What does this corner-trim lesson teach?",
        "choices": [
          "Seat the corner, then knife-trim the crease for a clean edge finish.",
          "How ambient wind changes wet-out on tall glass.",
          "Cold-glass temperature windows from a weather app."
        ],
        "answer": 0
      },
      {
        "q": "When do you knife-trim the interior corner?",
        "choices": [
          "After the film is fully seated into the corner.",
          "While the liner is still fully on.",
          "Before any seating so the scrap falls free."
        ],
        "answer": 0
      },
      {
        "q": "Heat after corner trim?",
        "choices": [
          "Only if the film TDS calls for edge lock — never invent a temperature.",
          "Always max torch until the corner glosses.",
          "Heat replaces the need for a sharp blade."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-7699",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-rivet-rows",
    "vehicleId": "trailer",
    "title": "Trailer Rivet Rows",
    "goal": "Rivet rows seated after alignment. No scorched transfer tape. No tents.",
    "timeBox": "30 min per row section (starting target — set your own)",
    "badgeId": "badge-tr-rivets",
    "media": "media/photos/gallery/magenta-rivet-field-tented-heads.jpg",
    "mediaType": "photo",
    "practiceId": "prac-rivet",
    "keyTechniques": [
      "Hinge dry-fit graphics across riveted panels",
      "Squeegee field, soften per TDS and set each rivet, then post-heat",
      "Keep torch off film until alignment is done",
      "Clear liner piles before post-heat passes"
    ],
    "tools": [
      "Hinge tape",
      "Soft squeegee",
      "Heat per TDS",
      "Rivet brush/pad"
    ],
    "commonMistakes": [
      "Scorching hinge tape while still aligning",
      "Skipping post-heat on rivet fields",
      "Bridging entire rivet rows"
    ],
    "steps": [
      "Dry-fit/hinge graphic to existing art.",
      "Peel in sections; squeegee thoroughly.",
      "Remove hinge tape; soften per the film TDS and set each rivet.",
      "Post-heat rivets and edges per the film TDS; walk rows for tents.",
      "Final edge QC."
    ],
    "quiz": [
      {
        "q": "After squeegeeing over trailer rivet rows, why post-heat?",
        "choices": [
          "Relieves stress in the stretched film so it does not lift or tent back off the rivets.",
          "Only to change pantone color.",
          "Post-heat replaces all squeegee work."
        ],
        "answer": 0
      },
      {
        "q": "When is hinge/dry-fit used on trailer graphics?",
        "choices": [
          "Before full liner removal to confirm registration.",
          "After melting the film in place.",
          "Never on trailers."
        ],
        "answer": 0
      },
      {
        "q": "Torch use while hinge tape is still holding the alignment?",
        "choices": [
          "Keep heat off until alignment is done.",
          "Max heat to shrink the tape into the rivets.",
          "Torch replaces hinge tape."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-6788",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-roofline",
    "vehicleId": "trailer",
    "title": "Trailer Tall-Side Roofline",
    "goal": "Top edge runs straight the full length. Seams shed water.",
    "timeBox": "20 min layout before the hang (starting target — set your own)",
    "badgeId": "badge-tr-roof",
    "media": "media/photos/gallery/trailer-spot-graphics.jpg",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Establish a straight roofline reference before hang",
      "Ladder/platform safety on tall trailers",
      "Keep upper seams intentional for water shed",
      "Don't overreach along the eave"
    ],
    "tools": [
      "Level/chalk",
      "Locked ladder",
      "Magnets",
      "Soft squeegee"
    ],
    "commonMistakes": [
      "Drooping top edge along a long trailer",
      "Unsafe ladder stretch",
      "Seams that catch water at the roofline"
    ],
    "steps": [
      "Mark the roofline reference and plan seams to shed water.",
      "Stage panels safely.",
      "Hang lower panels first, stopping at the overlap line.",
      "Hang the top panel to the roofline, lapping over the lower panel.",
      "Distance QC of the top edge."
    ],
    "quiz": [
      {
        "q": "Why mark a roofline reference on long trailers?",
        "choices": [
          "Prevents drooping/crooked top edges across long runs.",
          "Rooflines are always laser-perfect from the factory.",
          "Marks replace rivet setting."
        ],
        "answer": 0
      },
      {
        "q": "Tall trailer sides require...",
        "choices": [
          "Locked ladder/platform and no overreaching.",
          "Standing on the top cap.",
          "No safety gear ever."
        ],
        "answer": 0
      },
      {
        "q": "Upper seam planning?",
        "choices": [
          "Orient overlaps to shed water.",
          "Orient to catch water for cleaning.",
          "Seams don't matter on trailers."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-8971",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-door-hinge",
    "vehicleId": "trailer",
    "title": "Door Hinge Cutting",
    "goal": "Hinge cuts land in the void. No paint scores. Door cycles clean.",
    "timeBox": "20 min per hinge set (starting target — set your own)",
    "badgeId": "badge-tr-hinge",
    "media": "media/videos/trailer/orange-side-door-recess-ladder-trim.jpg",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Seat film before cutting",
      "Cut into hinge voids; fresh blade",
      "Leave tuck margin where trim allows",
      "Heat-set cuts per TDS"
    ],
    "tools": [
      "30-degree blades",
      "Tucking tool",
      "Knifeless tape option",
      "Heat per TDS"
    ],
    "commonMistakes": [
      "Scoring paint across hinge faces",
      "Flush-short cuts that expose substrate after shrink",
      "Cutting before film is seated"
    ],
    "steps": [
      "Seat film into hinge area.",
      "Cut into void with sharp blade.",
      "Tuck margin; avoid paint scores.",
      "Heat-set per TDS.",
      "Cycle door QC."
    ],
    "quiz": [
      {
        "q": "Why seat film before hinge cutting?",
        "choices": [
          "So the cut follows the real void and tension is controlled.",
          "Seating is optional on trailers.",
          "Cutting first always looks cleaner."
        ],
        "answer": 0
      },
      {
        "q": "Why leave a small tuck margin when trim allows?",
        "choices": [
          "Hide edge, cover substrate, reduce lift.",
          "So vinyl can expand wildly without cracking.",
          "Margins are only for storefront glass."
        ],
        "answer": 0
      },
      {
        "q": "Blade discipline at hinges?",
        "choices": [
          "Fresh blade; cut into void — not across unprotected paint.",
          "Dull blade so it cannot cut paint.",
          "Always cut toward your body for control."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-8974",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-panel-seg",
    "vehicleId": "trailer",
    "title": "Panel Segmentation",
    "goal": "Segments line up. No logo cut through a seam. QC between every segment.",
    "timeBox": "15 min planning, then QC after each segment (starting target — set your own)",
    "badgeId": "badge-tr-seg",
    "media": "media/photos/gallery/trailer-spot-graphics.jpg",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Break long trailers into manageable panel segments",
      "Match print continuity across segment seams",
      "Plan seams on natural breaks when design allows",
      "QC alignment after each segment before next hang"
    ],
    "tools": [
      "Tape measure",
      "Registration marks",
      "Hinge tape",
      "Soft squeegee"
    ],
    "commonMistakes": [
      "Trying one impossible full-length sheet",
      "Seams that cut through critical logos",
      "Skipping mid-job alignment checks"
    ],
    "steps": [
      "Plan segment map on paper/photos.",
      "Hang first segment; lock registration.",
      "Overlap/butt per design; keep continuity.",
      "Repeat with QC between segments.",
      "Final walk-around alignment."
    ],
    "quiz": [
      {
        "q": "Why segment long trailer graphics?",
        "choices": [
          "Manageable handling, better registration, safer installs.",
          "Segmentation is only for glass.",
          "One sheet is always easier on 53-foot trailers."
        ],
        "answer": 0
      },
      {
        "q": "When should you QC alignment on segmented jobs?",
        "choices": [
          "After each segment before hanging the next.",
          "Only after the truck leaves.",
          "Never — printers guarantee alignment."
        ],
        "answer": 0
      },
      {
        "q": "Seam placement preference when design allows?",
        "choices": [
          "On natural body breaks / less critical art areas.",
          "Directly through the middle of every logo.",
          "Randomly for artistic effect."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-alignment",
    "vehicleId": "fleet",
    "title": "Fleet Alignment Rules",
    "goal": "Unit 2 matches unit 1 on your fleet sheet. Photo proof.",
    "timeBox": "15 min measure card per unit (starting target — set your own)",
    "badgeId": "badge-fl-align",
    "media": "media/videos/fleet/pink-caddy-wrap5.jpg",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Same reference heights across every vehicle in the fleet",
      "Photo documentation of first unit as the standard",
      "Measure from fixed OEM points, not eyeball",
      "Keep brand marks (3M / Avery Dennison / BriteLine) consistent per spec"
    ],
    "tools": [
      "Master measurement sheet",
      "Level",
      "Camera",
      "Shared marks kit"
    ],
    "commonMistakes": [
      "Each installer inventing their own height",
      "No photo standard from unit #1",
      "Mixing film brands mid-fleet without approval"
    ],
    "steps": [
      "Build a fleet measurement card from unit #1.",
      "Photograph standard views.",
      "Apply same references on every unit.",
      "Audit alignment before release.",
      "Log deviations."
    ],
    "quiz": [
      {
        "q": "What should define logo height across a fleet?",
        "choices": [
          "A shared measurement card from fixed OEM points.",
          "Each tech's personal preference.",
          "Whatever fits the leftover scrap."
        ],
        "answer": 0
      },
      {
        "q": "Why photograph the first finished unit?",
        "choices": [
          "It becomes the visual standard for the rest of the fleet.",
          "Photos replace measurements.",
          "Only for social media."
        ],
        "answer": 0
      },
      {
        "q": "Brand consistency on fleet jobs?",
        "choices": [
          "Stay on the specified 3M, Avery Dennison, or BriteLine product.",
          "Mix any vinyl to use up scraps.",
          "Brand doesn't matter for fleets."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-multi-vehicle",
    "vehicleId": "fleet",
    "title": "Multi-Vehicle Workflow",
    "goal": "Every panel labeled by unit. Nothing leaves without QC sign-off.",
    "timeBox": "10 min intake per vehicle (starting target — set your own)",
    "badgeId": "badge-fl-multi",
    "media": "media/videos/fleet/seam-peel-rework-zest-life.jpg",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Batch prep, install, QC when shop flow allows",
      "Stagger crews so one vehicle isn't starved of tools",
      "Label panels by unit number",
      "Keep TDS sheets for the film lot on the cart"
    ],
    "tools": [
      "Unit labels",
      "Shared tool cart",
      "Job tickets",
      "Progress board"
    ],
    "commonMistakes": [
      "Panels mixed between units",
      "No TDS on the floor for the film lot",
      "Finishing unit 5 before QC on unit 1"
    ],
    "steps": [
      "Intake and label every vehicle/panel kit.",
      "Prep bay sequence.",
      "Install to fleet standard.",
      "QC and photo each unit.",
      "Release only after checklist sign-off."
    ],
    "quiz": [
      {
        "q": "Why label panels by unit number?",
        "choices": [
          "Prevents mixing kits across vehicles.",
          "Labels replace cleaning.",
          "Only needed for storefronts."
        ],
        "answer": 0
      },
      {
        "q": "Smart fleet shop flow?",
        "choices": [
          "Batch prep/install/QC with clear unit tickets.",
          "Ignore order and grab random vans.",
          "Skip QC until the whole fleet is wrapped."
        ],
        "answer": 0
      },
      {
        "q": "TDS on a multi-vehicle job?",
        "choices": [
          "Keep the correct product TDS with the film lot on the cart.",
          "Invent one temperature for all lots.",
          "TDS is only for architectural walls."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-mid-697405",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-qc",
    "vehicleId": "fleet",
    "title": "Fleet Quality Control",
    "goal": "Same checklist, same photos, every unit. Lead signs off.",
    "timeBox": "15 min per unit (starting target — set your own)",
    "badgeId": "badge-fl-qc",
    "media": "media/photos/gallery/pink-caddy-bumper-close-up.jpg",
    "mediaType": "photo",
    "practiceId": "prac-rivet",
    "keyTechniques": [
      "Same QC checklist on every unit",
      "Distance view + close rivet/edge inspection",
      "Door cycle checks",
      "Photo archive before release"
    ],
    "tools": [
      "QC checklist",
      "Camera",
      "Microfiber",
      "Notebook/job app"
    ],
    "commonMistakes": [
      "Different standards per installer",
      "Releasing without door cycle",
      "No photo record for callbacks"
    ],
    "steps": [
      "Run shared QC checklist.",
      "Fix defects before next unit.",
      "Photograph standards views.",
      "Get lead sign-off.",
      "Archive with job ticket."
    ],
    "quiz": [
      {
        "q": "Fleet QC should be...",
        "choices": [
          "The same checklist on every unit.",
          "Optional for experienced techs.",
          "Different rules per installer for creativity."
        ],
        "answer": 0
      },
      {
        "q": "Why archive photos before release?",
        "choices": [
          "Documents standard and protects against callback disputes.",
          "Photos weaken adhesive.",
          "Only marketing needs photos."
        ],
        "answer": 0
      },
      {
        "q": "Door cycle on fleet units?",
        "choices": [
          "Required QC for swing/slide/roll doors.",
          "Never cycle doors after wrap.",
          "Only on storefront glass."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "v-named-corngraphic-1_ycBu",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-squeegee-strokes",
    "vehicleId": "van",
    "title": "Squeegee Strokes: Tack, Then Commit",
    "goal": "Every inch of the panel bonded. No missed strips, no scratches, no trapped air.",
    "timeBox": "15 min on a flat practice panel (starting target, set your own)",
    "badgeId": "badge-van-squeegee",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Light strokes first to place and glass the film, firm strokes only once it sits right",
      "Felt edge on the film face so the squeegee does not scratch it",
      "Overlap every stroke by about half the blade so nothing gets skipped",
      "Work from the hinge or center out to the edges, one section at a time"
    ],
    "tools": [
      "Felt-edge squeegee",
      "Spare felt sleeves",
      "Masking tape for a hinge",
      "Microfiber towel"
    ],
    "commonMistakes": [
      "Pressing hard while the film is still being positioned",
      "Side-by-side strokes with gaps between them",
      "A bare or dirty squeegee edge on gloss or printed film",
      "Pushing air toward a spot that is already stuck down"
    ],
    "steps": [
      "Hinge or tack the film where it belongs. Do not bond anything yet.",
      "Glass the section with light strokes so it lies flat with no wrinkles.",
      "Bond it with firm strokes from the hinge or center out, each one overlapping the last by about half.",
      "Keep the air moving toward an open edge, never toward a tacked area.",
      "Re-squeegee every edge and overlap before you move on."
    ],
    "quiz": [
      {
        "q": "You are still positioning the film. How hard do you squeegee?",
        "choices": [
          "Firm, so it does not slide.",
          "Light, just enough to place and glass it.",
          "Do not touch it until it is trimmed."
        ],
        "answer": 1
      },
      {
        "q": "Why overlap each stroke by about half the blade?",
        "choices": [
          "It looks better on video.",
          "So no strip is missed. Missed strips become bubbles and lifts.",
          "It makes the film stretch more."
        ],
        "answer": 1
      },
      {
        "q": "Which way do you push trapped air?",
        "choices": [
          "Toward an open edge.",
          "Toward the middle of the panel.",
          "Toward a tacked corner."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-paint-check",
    "vehicleId": "fleet",
    "title": "Paint Check Before You Wrap",
    "goal": "Know if the paint will survive the wrap and the removal before film goes on.",
    "timeBox": "10 min per unit (starting target, set your own)",
    "badgeId": "badge-fl-paint",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Run a quick tape test on each panel you will wrap",
      "Look for chalky, peeling, or cracked paint and fresh body work",
      "Repair paint must be fully cured per the paint maker and the film TDS",
      "Write down what you found and show the owner before you start"
    ],
    "tools": [
      "Strong masking or packing tape",
      "Plastic applicator",
      "Flashlight",
      "Phone camera",
      "Job notes"
    ],
    "commonMistakes": [
      "Wrapping over peeling clear coat and getting blamed when it comes off with the wrap",
      "Wrapping fresh repair paint before it has cured",
      "Skipping the check because the unit looks clean"
    ],
    "steps": [
      "Clean a small test spot on each panel you will wrap.",
      "Press a strip of strong tape down hard with an applicator.",
      "Rip it back fast, folded back on itself.",
      "Look at the tape. Paint, clear coat, or chalk on it means that paint will not survive removal.",
      "Photo the result, note it on the job, and tell the owner before any film goes on."
    ],
    "quiz": [
      {
        "q": "Paint comes off on the tape. What now?",
        "choices": [
          "Wrap it anyway. The film will hold it on.",
          "Stop. Document it and tell the owner before you wrap.",
          "Sand it and wrap the same day."
        ],
        "answer": 1
      },
      {
        "q": "The side was repainted two days ago. Wrap it?",
        "choices": [
          "Yes, if it feels dry.",
          "Only after the paint is fully cured per the paint maker and the film TDS.",
          "Yes, post-heat will cure it."
        ],
        "answer": 1
      },
      {
        "q": "Why photo the tape test?",
        "choices": [
          "So the record shows the paint was bad before you started.",
          "For social media.",
          "It is not needed."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-outgas-check",
    "vehicleId": "trailer",
    "title": "Trailer Side Gas Check (FRP and Foam-Filled)",
    "goal": "No bubbles showing up days after the install from a side that gives off gas.",
    "timeBox": "5 min to set the test, check it the next day (starting target, set your own)",
    "badgeId": "badge-tr-outgas",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Know which sides can give off gas: fiberglass (FRP), foam-filled walls, fresh paint, some plastics",
      "Put a small test patch on before the job and leave it at least overnight",
      "Bubbles under the patch mean wait and test again, do not wrap",
      "Chalky gel coat needs cleaning down to a sound surface first"
    ],
    "tools": [
      "Small scrap of the job film",
      "Marker",
      "Phone camera",
      "Cleaning kit"
    ],
    "commonMistakes": [
      "Wrapping a fresh FRP or foam-filled side the same day you see it",
      "Pinning bubbles for days instead of finding the cause",
      "Ignoring chalky gel coat"
    ],
    "steps": [
      "Clean a small area on the trailer side.",
      "Apply a scrap of the job film and squeegee it down well. Mark the date on it.",
      "Leave it at least overnight.",
      "Check for bubbles under the patch. None: go. Bubbles: the side is giving off gas.",
      "If it bubbles, wait and retest. Tell the owner the job waits until the test passes."
    ],
    "quiz": [
      {
        "q": "Bubbles show up under the test patch the next morning. What does it mean?",
        "choices": [
          "The film is bad.",
          "The side is giving off gas. Wait and retest.",
          "Nothing. Wrap it."
        ],
        "answer": 1
      },
      {
        "q": "Which side needs the gas check most?",
        "choices": [
          "Fiberglass or foam-filled trailer walls.",
          "Window glass.",
          "Painted steel that is years old."
        ],
        "answer": 0
      },
      {
        "q": "Bubbles keep coming back on a finished FRP trailer. Best first move?",
        "choices": [
          "Keep pinning them every day.",
          "Stop and check if the side is giving off gas before more film goes on.",
          "Torch the panel."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-seam-moisture",
    "vehicleId": "trailer",
    "title": "Dry the Seams and Rivet Lines",
    "goal": "No water hiding in seams, rivet lines, or lower lips when film goes on.",
    "timeBox": "10 min per side after washing (starting target, set your own)",
    "badgeId": "badge-tr-dry",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-rivet",
    "keyTechniques": [
      "Water hides in rivet lines, panel seams, door bottoms and lower lips after a wash",
      "Blow it out with air, then wipe the lips dry",
      "Wrap a plastic applicator in a clean towel to reach into seam lips",
      "Cold trailer into a warm bay sweats. Let it warm up and wipe again"
    ],
    "tools": [
      "Air blower or compressed air",
      "Plastic applicator",
      "Lint-free towels",
      "IPA wipe"
    ],
    "commonMistakes": [
      "Wiping the face and leaving water in the seams",
      "Starting right after a cold trailer rolls into a warm bay",
      "Squeegeeing film over a wet rivet line"
    ],
    "steps": [
      "Wash and rinse the side.",
      "Blow out every seam, rivet line and lower lip, top to bottom.",
      "Run a towel-wrapped applicator along each seam lip.",
      "Final IPA wipe and let it flash off.",
      "Run a dry finger along the lowest seam lip. Still wet: dry it again before film."
    ],
    "quiz": [
      {
        "q": "Where does water hide after a wash?",
        "choices": [
          "Only on the flat face.",
          "Rivet lines, seams, door bottoms and lower lips.",
          "Nowhere if you towel dry."
        ],
        "answer": 1
      },
      {
        "q": "A cold trailer just came into the warm bay and the side fogs up. Next?",
        "choices": [
          "Start right away.",
          "Let it warm up, then wipe it dry again.",
          "Post-heat the bare metal."
        ],
        "answer": 1
      },
      {
        "q": "Best way to dry inside a seam lip?",
        "choices": [
          "Applicator wrapped in a clean towel.",
          "Your bare finger.",
          "Leave it, film will push the water out."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "sf-knifeless-lead",
    "vehicleId": "storefront",
    "title": "Knifeless Tape: Lead, Tail and Pull",
    "goal": "Clean cut lines with no blade on the surface and no wandering cut.",
    "timeBox": "15 min on a practice panel (starting target, set your own)",
    "badgeId": "badge-sf-knifeless",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Run the tape past the cut line on both ends so you have a lead and a tail to grab",
      "Lay the film over the tape relaxed, not stretched",
      "Pull the filament back low and along the line, not up and away",
      "Pull out both halves of the carrier tape after the cut"
    ],
    "tools": [
      "3M Knifeless Tape (the line made for the film you are cutting)",
      "Felt-edge squeegee",
      "Microfiber towel"
    ],
    "commonMistakes": [
      "No lead left, so there is nothing to grab",
      "Pulling the filament straight up, so it tears or wanders",
      "Leaving carrier tape under the edge, so the edge lifts",
      "Stretching film tight over the tape line"
    ],
    "steps": [
      "Lay the tape where the cut goes, with several inches past each end.",
      "Lay the film over it relaxed and press it onto the tape with a soft stroke.",
      "Lift the lead out through the film.",
      "Pull the filament back low and steady along the line.",
      "Pull away the waste, then both carrier strips, and re-squeegee the new edge."
    ],
    "quiz": [
      {
        "q": "Why leave tape past both ends of the cut?",
        "choices": [
          "To save tape.",
          "So you have a lead and a tail to grab and finish the cut.",
          "It does not matter."
        ],
        "answer": 1
      },
      {
        "q": "How do you pull the filament?",
        "choices": [
          "Straight up, fast.",
          "Back low and along the line, steady.",
          "Across the line."
        ],
        "answer": 1
      },
      {
        "q": "The cut is done. What is left to remove?",
        "choices": [
          "Nothing.",
          "Both halves of the carrier tape under the film.",
          "The whole panel."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-wrinkle-recovery",
    "vehicleId": "van",
    "title": "Wrinkle and Crease Recovery",
    "goal": "Wrinkles lifted and re-laid before they lock into the film.",
    "timeBox": "10 min on a practice curve (starting target, set your own)",
    "badgeId": "badge-van-wrinkle",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-recess",
    "keyTechniques": [
      "Never squeegee over a wrinkle. It locks into a crease",
      "Lift the film back past where the wrinkle starts",
      "Warm per the film's TDS so it relaxes, then re-glass with even tension",
      "White marks or a sharp crease that will not relax means replace that piece"
    ],
    "tools": [
      "Felt-edge squeegee",
      "Heat gun, set per the film TDS",
      "Wrap glove",
      "Knifeless tape for a patch if needed"
    ],
    "commonMistakes": [
      "Squeegeeing a wrinkle flat and calling it done",
      "Pulling only one corner, which makes new wrinkles",
      "Overheating film to force a crease out"
    ],
    "steps": [
      "Stop squeegeeing as soon as a wrinkle forms.",
      "Lift the film back past the start of the wrinkle.",
      "Warm it only per the film's TDS so it relaxes.",
      "Spread the tension evenly from two sides and re-glass it.",
      "If it still shows white marks or a hard crease, replace that piece."
    ],
    "quiz": [
      {
        "q": "A wrinkle forms as you squeegee. First move?",
        "choices": [
          "Squeegee harder.",
          "Stop and lift the film back past the wrinkle.",
          "Cut it out with a blade on the paint."
        ],
        "answer": 1
      },
      {
        "q": "How hot do you heat to relax it?",
        "choices": [
          "Until it smokes.",
          "Only as hot as the film's TDS says.",
          "Heat does nothing."
        ],
        "answer": 1
      },
      {
        "q": "White stress marks stay after you re-lay it. Now?",
        "choices": [
          "Leave it.",
          "Replace that piece.",
          "Post-heat it until it shines."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "rv-emergency-exits",
    "vehicleId": "rv-bus",
    "title": "Bus Emergency Exits and Window Rules",
    "goal": "Every emergency exit opens and stays marked after the wrap.",
    "timeBox": "10 min check before release (starting target, set your own)",
    "badgeId": "badge-rv-exits",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Find every emergency exit window, roof hatch and door before layout",
      "Never cover or glue down an exit's rubber gasket, release handle or exit label",
      "Trim the film back off the gasket so the window can open",
      "Check local rules before putting window perf where the driver looks"
    ],
    "tools": [
      "Marker or tape to flag exits",
      "Knifeless tape",
      "Felt-edge squeegee",
      "QC checklist"
    ],
    "commonMistakes": [
      "Wrapping right over the exit gasket",
      "Covering exit labels or handles",
      "Putting perf on windows the driver needs without checking local rules"
    ],
    "steps": [
      "Walk the bus and flag every emergency exit with tape before layout.",
      "Plan seams and perf so no film lands on exit gaskets, handles or labels.",
      "Trim the film back off each exit gasket.",
      "Open and close every exit window and hatch at QC.",
      "Log each exit as checked on the job sheet."
    ],
    "quiz": [
      {
        "q": "Film on an emergency exit window. Where does it stop?",
        "choices": [
          "Over the gasket, sealed down.",
          "Trimmed back off the rubber gasket.",
          "It covers the whole window and frame."
        ],
        "answer": 1
      },
      {
        "q": "When do you find the exits?",
        "choices": [
          "At QC only.",
          "Before layout, and flag them.",
          "After the customer asks."
        ],
        "answer": 1
      },
      {
        "q": "Exit label is under where the art goes. What do you do?",
        "choices": [
          "Cover it, the art matters more.",
          "Keep it uncovered and plan the art around it.",
          "Move it with a blade."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "sf-glass-graphics",
    "vehicleId": "storefront",
    "title": "Storefront Glass Graphics: Method by the TDS",
    "goal": "Clean, bubble-free glass graphics put on the way the film maker says.",
    "timeBox": "20 min per pane (starting target, set your own)",
    "badgeId": "badge-sf-glass",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Read the film TDS first: air-release film goes on dry, wet only if the TDS allows it",
      "Tack in the center, rough trim to the pane, then squeegee center out",
      "No heat gun aimed at the glass",
      "Trim back off gaskets and silicone, then re-squeegee every edge"
    ],
    "tools": [
      "Glass cleaner without wax, then IPA",
      "Felt-edge squeegee",
      "Fresh blade in a safety holder",
      "Microfiber towels",
      "Masking tape for a hinge"
    ],
    "commonMistakes": [
      "Wet-applying an air-release film",
      "Heating film on the glass so the edges shrink and curl",
      "Running film onto the gasket or silicone",
      "Cleaner with wax in it"
    ],
    "steps": [
      "Clean the glass with a no-wax cleaner, then IPA. Dry the corners and edges.",
      "Check the TDS for dry or wet method.",
      "Hinge or tack the graphic in the center and rough trim it to the pane.",
      "Squeegee from the center out with overlapping strokes.",
      "Trim back off gaskets and silicone, then re-squeegee every edge."
    ],
    "quiz": [
      {
        "q": "The film has air-release channels. Wet or dry?",
        "choices": [
          "Wet.",
          "Dry.",
          "Either."
        ],
        "answer": 1
      },
      {
        "q": "Edges curl after heating the film on the glass. Why?",
        "choices": [
          "Heat on glass shrinks the film and lifts the edges.",
          "The glass was too clean.",
          "Wrong blade."
        ],
        "answer": 0
      },
      {
        "q": "Where does the film stop at the frame?",
        "choices": [
          "On the gasket.",
          "Trimmed back off the gasket and silicone.",
          "Wrapped behind the frame."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-old-graphic-removal",
    "vehicleId": "fleet",
    "title": "Pulling Old Fleet Graphics",
    "goal": "Old film off with the paint intact and the adhesive cleaned up.",
    "timeBox": "Test a corner first, then time the rest (starting target, set your own)",
    "badgeId": "badge-fl-removal",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Test a corner first to see how the film and the paint behave",
      "Pull slow, low and close to the surface. A high angle leaves glue behind",
      "Cold film tears. Warm it per the film maker's removal guide",
      "Clean leftover adhesive with a remover the film maker approves, then prep as new"
    ],
    "tools": [
      "Plastic razor blades",
      "Heat gun, set per the removal guide",
      "Adhesive remover approved by the film maker",
      "Microfiber towels",
      "Phone camera"
    ],
    "commonMistakes": [
      "Yanking straight up and leaving all the glue on the panel",
      "Steel blade on paint",
      "Wrapping over old film that is failing"
    ],
    "steps": [
      "Photo the unit and any paint damage before you start.",
      "Lift a corner with a plastic blade and test the pull.",
      "Warm per the removal guide if the film tears or leaves glue.",
      "Pull slow and low along the panel.",
      "Remove leftover adhesive with an approved remover, then do full prep before new film."
    ],
    "quiz": [
      {
        "q": "Glue stays on the panel as you pull. Most likely fix?",
        "choices": [
          "Pull faster and higher.",
          "Lower the angle, slow down, and warm per the removal guide.",
          "Leave the glue under the new wrap."
        ],
        "answer": 1
      },
      {
        "q": "What blade on paint?",
        "choices": [
          "Plastic.",
          "Steel.",
          "Any."
        ],
        "answer": 0
      },
      {
        "q": "Old graphics are cracking and lifting. Wrap over them?",
        "choices": [
          "Yes, it saves time.",
          "No. Remove them and prep the surface first.",
          "Only on the sides."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-release-aftercare",
    "vehicleId": "fleet",
    "title": "Release Check and Aftercare Handoff",
    "goal": "Every unit leaves with edges sealed and a driver who knows how to treat it.",
    "timeBox": "10 min per unit (starting target, set your own)",
    "badgeId": "badge-fl-aftercare",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Re-squeegee every edge, seam and overlap before release",
      "Keep the unit inside as long as the film TDS says before cold or rain",
      "No washing until the wait in the film TDS is over",
      "Set follow-up checks: a few days, about a week, and about a month"
    ],
    "tools": [
      "Felt-edge squeegee",
      "Heat gun, set per the film TDS",
      "Written care sheet",
      "QC checklist",
      "Phone camera"
    ],
    "commonMistakes": [
      "Releasing a unit with unsealed edges",
      "Sending it straight out into rain or cold",
      "Pressure washing at the edges right after install",
      "No follow-up, so small lifts become big ones"
    ],
    "steps": [
      "Re-squeegee all edges, seams and overlaps, and post-heat per the film TDS.",
      "Photo every side for the job record.",
      "Hand the driver a care sheet: hand wash, no pressure wand at edges, no wash until the TDS wait is over.",
      "Keep it inside per the TDS before it goes into cold or rain.",
      "Book the follow-up checks and fix small lifts early."
    ],
    "quiz": [
      {
        "q": "Last step before the unit leaves?",
        "choices": [
          "Re-squeegee every edge, seam and overlap.",
          "Wash it.",
          "Nothing."
        ],
        "answer": 0
      },
      {
        "q": "When can the driver wash it?",
        "choices": [
          "Same day.",
          "After the wait in the film TDS.",
          "Never."
        ],
        "answer": 1
      },
      {
        "q": "Why do follow-up checks?",
        "choices": [
          "To catch small lifts before they grow.",
          "To sell more film.",
          "They are not useful."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "rv-solo-panel-hang",
    "vehicleId": "rv-bus",
    "title": "Solo Big-Panel Hang on Tall Sides",
    "goal": "One person hangs a tall printed panel straight, with no liner on the floor and no film stuck to itself.",
    "timeBox": "30 min per panel (starting target, set your own)",
    "badgeId": "badge-rv-solo",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Hang the panel dry with magnets and line it up before any liner comes off",
      "Run a hinge of masking tape across the middle so the panel cannot drift",
      "Work one half at a time: flip it over the hinge, pull that liner, cut it off, lay it down",
      "Keep the free film off the ground and off itself while you work"
    ],
    "tools": [
      "Strong magnets (plenty of them)",
      "Masking tape",
      "Felt-edge squeegee",
      "Knife for the liner only",
      "Locked ladder or platform",
      "Bucket or bag for liner"
    ],
    "commonMistakes": [
      "Pulling the whole liner at once on a tall panel",
      "Hinging from the top so the panel drops onto itself",
      "Letting liner pile up under the ladder",
      "Reaching past your hips on the ladder instead of moving it"
    ],
    "steps": [
      "Stage the panel on the side with magnets. Check it against your marks and the panel next to it.",
      "Run masking tape across the middle as a hinge, from edge to edge.",
      "Flip the top half over the hinge, peel that liner back to the hinge and cut it off.",
      "Lay the top half down and squeegee from the hinge up and out.",
      "Remove the hinge tape, flip the bottom half, peel, cut and squeegee from the middle down. Bag the liner as you go."
    ],
    "quiz": [
      {
        "q": "You are alone with a tall panel. When does the liner come off?",
        "choices": [
          "Before you climb the ladder.",
          "After it is lined up on magnets and hinged, one half at a time.",
          "All at once so it goes faster."
        ],
        "answer": 1
      },
      {
        "q": "Where does the hinge go on a tall panel?",
        "choices": [
          "Across the middle.",
          "At the very bottom.",
          "No hinge is needed alone."
        ],
        "answer": 0
      },
      {
        "q": "The edge you need is just out of reach. What do you do?",
        "choices": [
          "Lean out and stretch.",
          "Climb down and move the ladder.",
          "Stand on the top cap."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "tr-bay-conditions",
    "vehicleId": "trailer",
    "title": "Bay Conditions: Cold, Damp and Dust",
    "goal": "Film goes on in conditions the film TDS allows, with no moisture or dust trapped under it.",
    "timeBox": "10 min check before every install (starting target, set your own)",
    "badgeId": "badge-tr-bay",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Read the film TDS for the allowed install range and stay inside it",
      "Let the film and the unit come to bay conditions before you start",
      "Cold units sweat when they roll in. Wait and wipe again",
      "Kill the dust: sweep and wet the floor, close the doors, no sanding nearby"
    ],
    "tools": [
      "Infrared thermometer to read the surface",
      "Hygrometer for the bay",
      "Lint-free towels",
      "Broom and water for the floor"
    ],
    "commonMistakes": [
      "Installing on a cold unit because the shop air feels warm",
      "Leaving the bay door open on a windy day",
      "Opening a cold roll and starting right away",
      "Sanding or grinding in the same bay"
    ],
    "steps": [
      "Check the film TDS for the install range.",
      "Read the surface of the unit with an IR thermometer, not just the air.",
      "Let the film roll and the unit sit in the bay until both are in range.",
      "Sweep, wet the floor and close doors to keep dust down.",
      "Wipe the surface one last time right before film goes on."
    ],
    "quiz": [
      {
        "q": "Shop air feels fine but the trailer just came in cold. Start?",
        "choices": [
          "Yes.",
          "No. Read the surface and wait until it is in the TDS range.",
          "Yes, heat the film more."
        ],
        "answer": 1
      },
      {
        "q": "Where do you get the allowed install range?",
        "choices": [
          "A forum post.",
          "The film TDS.",
          "Guess by feel."
        ],
        "answer": 1
      },
      {
        "q": "Best way to keep dust out of the install?",
        "choices": [
          "Fan blowing across the bay.",
          "Sweep, wet the floor, close the doors, no sanding nearby.",
          "Work faster."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-cab-door-layout",
    "vehicleId": "fleet",
    "title": "Cab Door Graphics: Layout and Handle",
    "goal": "Door lettering sits level to the truck, reads clean, and clears the handle and gaps.",
    "timeBox": "20 min per door (starting target, set your own)",
    "badgeId": "badge-fl-cabdoor",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-panel-align",
    "keyTechniques": [
      "Line up off the body lines and door bottom, not a level or the ground",
      "Measure both doors the same way so left and right match",
      "Keep text, phone numbers and logos off the handle, the gaps and the body lines",
      "Pull the handle if you can. If not, relief it so film is never stretched into the cup"
    ],
    "tools": [
      "Tape measure",
      "Masking tape for marks and hinge",
      "Felt-edge squeegee",
      "Knifeless tape",
      "Plastic trim tool"
    ],
    "commonMistakes": [
      "Leveling off the ground on a truck that sits crooked",
      "Running a phone number through the door handle",
      "Different heights left and right",
      "Stretching film down into the handle cup"
    ],
    "steps": [
      "Clean the door, including the edges and the handle area.",
      "Measure from the door bottom or a body line and mark the top line with tape at both ends.",
      "Hang the graphic on a tape hinge and check it from several steps back.",
      "Peel, squeegee from the hinge out, and work around the handle without stretching into it.",
      "Trim at the door edges, open the door to check the edges, and repeat the same marks on the other side."
    ],
    "quiz": [
      {
        "q": "What do you line door lettering up to?",
        "choices": [
          "A bubble level.",
          "The door bottom or a body line.",
          "The ground."
        ],
        "answer": 1
      },
      {
        "q": "Phone number would cross the handle. Fix?",
        "choices": [
          "Run it through.",
          "Move or resize the art so it clears the handle.",
          "Cut the handle out of the number."
        ],
        "answer": 1
      },
      {
        "q": "How do you check the layout before peeling?",
        "choices": [
          "Step back several steps and look at the whole truck.",
          "Look from an inch away.",
          "Peel first and check after."
        ],
        "answer": 0
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "fl-prestart-walkaround",
    "vehicleId": "fleet",
    "title": "Pre-Install Walkaround and Photo Log",
    "goal": "Every dent, chip, rust spot and missing part is on record before you touch the unit.",
    "timeBox": "10 min per unit (starting target, set your own)",
    "badgeId": "badge-fl-walk",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-seam",
    "keyTechniques": [
      "Walk the whole unit before you wash it or touch it",
      "Photo every side, then close-ups of damage, rust, cracked lights and old graphics",
      "Note what you will remove and what stays on",
      "Get the owner or driver to see the notes before work starts"
    ],
    "tools": [
      "Phone camera",
      "Job notes or the job manager",
      "Flashlight",
      "Masking tape to flag spots"
    ],
    "commonMistakes": [
      "Finding a dent after the wrap and getting blamed for it",
      "No photos of the old graphics before removal",
      "Not noting cracked lights or loose trim you will touch"
    ],
    "steps": [
      "Photo all four sides and the roof if you can reach it safely.",
      "Close-up photos of dents, chips, rust, cracked lights and loose trim.",
      "Flag each spot with tape and note it on the job.",
      "Note the parts you will remove and put back.",
      "Show the notes to the owner or driver before you start."
    ],
    "quiz": [
      {
        "q": "When do you do the walkaround?",
        "choices": [
          "After the install.",
          "Before you wash or touch the unit.",
          "Only on new trucks."
        ],
        "answer": 1
      },
      {
        "q": "Why photo old graphics before removal?",
        "choices": [
          "To show what was there and any damage under it.",
          "For fun.",
          "It is not needed."
        ],
        "answer": 0
      },
      {
        "q": "A cracked marker light you will remove and refit. What do you do?",
        "choices": [
          "Nothing.",
          "Photo it and note it before you touch it.",
          "Fix it for free."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  },
  {
    "id": "van-bubble-triage",
    "vehicleId": "van",
    "title": "Bubble Triage: Air, Dirt or Gas",
    "goal": "Know what the bump is before you fix it, and fix it without a blade on the film.",
    "timeBox": "5 min per spot (starting target, set your own)",
    "badgeId": "badge-van-bubble",
    "media": "",
    "mediaType": "photo",
    "practiceId": "prac-recess",
    "keyTechniques": [
      "Press it: air moves or flattens, dirt stays a hard point",
      "Air: pin it at one edge with an air release tool, push the air out, then post-heat per the TDS",
      "Dirt: lift and clean if the film releases, or replace the piece",
      "New bubbles days later on fiberglass or foam sides: check for gas before fixing more"
    ],
    "tools": [
      "Air release tool",
      "Felt-edge squeegee",
      "Heat gun, set per the film TDS",
      "Lint-free towel",
      "Flashlight"
    ],
    "commonMistakes": [
      "Slicing a bubble with a knife",
      "Pinning a bump that is really dirt",
      "Chasing bubbles that keep coming back without checking the substrate"
    ],
    "steps": [
      "Shine a light across the spot and press it gently.",
      "If it flattens or moves, it is air. Pin it at one edge with an air release tool.",
      "Push the air out toward the hole with a soft stroke, then post-heat per the film TDS.",
      "If it is a hard point, it is dirt. Lift and clean if the film releases, or replace the piece.",
      "If bubbles keep coming back on fiberglass or foam sides, stop and run a gas check."
    ],
    "quiz": [
      {
        "q": "You press the bump and it stays a hard point. What is it?",
        "choices": [
          "Air.",
          "Dirt under the film.",
          "Glue."
        ],
        "answer": 1
      },
      {
        "q": "What tool opens an air bubble?",
        "choices": [
          "Air release tool at one edge.",
          "Knife across the middle.",
          "Heat gun only."
        ],
        "answer": 0
      },
      {
        "q": "Bubbles keep coming back on a fiberglass side. Next?",
        "choices": [
          "Pin them every day.",
          "Check if the side is giving off gas.",
          "Add more film on top."
        ],
        "answer": 1
      }
    ],
    "relatedVideoId": "",
    "failPhoto": "",
    "passPhoto": ""
  }
];
window.WRAP911_DATA.workflowSteps = {
  /* 2.6.6: steps in job order (prep, layout, heat, cut/post-heat/QC). Was Heat, Layout, Prep, Cut. Step text unchanged. */
  "van": [
    {
      "id": "vw-roof",
      "title": "Roof Wrap Safety",
      "type": "Prep",
      "media": "media/photos/gallery/dusty-rose-gmc-c-pillar-ladder-tuck.jpg",
      "instructions": "Set locked platform. Clear liner. Stage film from ground. Install with soft tools in channels.",
      "tools": [
        "Ladder/scaffold",
        "Magnets",
        "Second person"
      ],
      "safety": [
        "Three points of contact",
        "No top-cap standing",
        "Bay traffic awareness"
      ],
      "technique": "Height work fails first on footing, then on technique.",
      "mistakes": [
        "Climbing with full loose sheet",
        "Ignoring bay traffic"
      ]
    },
    {
      "id": "vw-slide",
      "title": "Sliding Door Alignment",
      "type": "Layout",
      "media": "",
      "instructions": "Mark horizontal references across body and slider. Dry-fit. Install; manage seals. Cycle before final lock.",
      "tools": [
        "Level",
        "Hinge tape",
        "Knifeless"
      ],
      "safety": [
        "Keep hands clear of track pinch points"
      ],
      "technique": "Pattern continuity across the gap sells the wrap — measure twice.",
      "mistakes": [
        "Binding in weatherstrip",
        "Crooked bands"
      ]
    },
    {
      "id": "vw-recess",
      "title": "Deep Recess Heating",
      "type": "Heat",
      "media": "media/videos/van/rear-vehicle-gate-wrap.jpg",
      "instructions": "Glass ridges first. Foam-roll channels. Heat only to pliable per TDS. Feed, don't bridge-and-stretch.",
      "tools": [
        "Foam roller",
        "Heat tool",
        "Soft pad"
      ],
      "safety": [
        "Stable heat base",
        "Ventilation"
      ],
      "technique": "Soft tools win in corrugations — hard center strokes crease and trap air.",
      "mistakes": [
        "Melting film into channels",
        "Hard squeegee down tunnel centers"
      ]
    },
    {
      "id": "vw-hinge",
      "title": "Rear Hinge Workflow",
      "type": "Cut",
      "media": "",
      "instructions": "Hinge dry-fit. Peel in sections. Cut/tuck hinge line. Post-heat edges. Slam-cycle QC.",
      "tools": [
        "Hinge tape",
        "Blades",
        "Heat per TDS"
      ],
      "safety": [
        "Fresh blades; cut into voids"
      ],
      "technique": "Confirm registration before full liner peel.",
      "mistakes": [
        "Full peel before dry-fit",
        "Tearing through knuckles"
      ]
    }
  ],
  "storefront": [
    {
      "id": "sw-wet",
      "title": "Dry Soft-Seat Recess",
      "type": "Prep",
      "media": "media/videos/architectural/gloss-recess-glass-out-yellow-squeegee.jpg",
      "instructions": "Clean the architectural recess/cubby. Apply by the method in the film TDS (air-release wrap films go on dry). Stage the magenta panel, soft-seat into the recess with a felt squeegee, and chase air to open edges. No glass or silicone claims \u2014 this is fixture/cubby soft seating.",
      "tools": [
        "Air-release tool",
        "Felt/soft squeegee",
        "Towels",
        "Detail brush"
      ],
      "safety": [
        "Floor clear of liner scraps",
        "Keep blades clear while seating"
      ],
      "technique": "Soft-seat and feed deep recesses \u2014 chase air to an open edge before the adhesive grabs.",
      "mistakes": [
        "Claiming glass/silicone prep on a wood cubby job",
        "Trapping air in the recess corner"
      ]
    },
    {
      "id": "sw-pane",
      "title": "Cubby / Recess Registration",
      "type": "Layout",
      "media": "media/videos/architectural/cubbies-compare-magenta-vs-white-liners.jpg",
      "instructions": "Compare adjacent cubby/recess bays for liner color, edge trim, and registration. Match returns and floor-to-wall seams bay-to-bay. Step-back QC for continuity \u2014 this is fixture lining, not storefront window panes.",
      "tools": [
        "Tape measure",
        "Straightedge",
        "Soft squeegee",
        "Low-tack tape"
      ],
      "safety": [
        "Watch blade tips near plywood edges"
      ],
      "technique": "Bay-to-bay registration sells the install \u2014 measure returns, don't assume identical cubbies.",
      "mistakes": [
        "Calling cubbies window panes/mullions",
        "Skipping bay-to-bay edge compare"
      ]
    },
    {
      "id": "sw-perf",
      "title": "Architectural Panel Hang",
      "type": "Install",
      "media": "media/videos/architectural/architectural-wall-wrap.jpg",
      "instructions": "Stage architectural sheet. Register pattern across panels. Glass field then seat returns. Trim to reveal.",
      "tools": [
        "Soft squeegee",
        "Blades",
        "Straightedge"
      ],
      "safety": [
        "Blade away from body"
      ],
      "technique": "Pattern continuity and soft seating beat forced stretch on architectural panels.",
      "mistakes": [
        "Pattern drift across panels",
        "Trimming before the field is seated"
      ]
    },
    {
      "id": "sw-weather",
      "title": "Corner Trim / Edge Finish",
      "type": "Cut",
      "media": "media/videos/prep/cutting-vinyl-6.jpg",
      "instructions": "Hand-seat film into the interior corner, then knife-trim the crease clean. Remove curled scrap. Lock the edge per film TDS. This is corner/edge finish craft \u2014 not ambient weather or outdoor glass conditions.",
      "tools": [
        "Fresh blades",
        "Soft squeegee / hand pressure",
        "TDS sheet"
      ],
      "safety": [
        "Cut away from hands; snap blades often"
      ],
      "technique": "Seat first, trim second \u2014 a clean corner cut only works after the film is fully seated.",
      "mistakes": [
        "Trimming before the corner is seated",
        "Inventing weather/TDS excuses for a knife-trim lesson"
      ]
    }
  ],
  /* 2.6.6: steps in job order (layout, install, rivets heat, cut/heat-set). Was Heat, Layout, Cut, Install. Step text unchanged. */
  "trailer": [
    {
      "id": "tw-roof",
      "title": "Roofline Alignment",
      "type": "Layout",
      "media": "",
      "instructions": "Mark roofline reference. Hang upper edge true. Plan water-shed seams. Distance QC.",
      "tools": [
        "Level",
        "Ladder",
        "Magnets"
      ],
      "safety": [
        "Locked ladder; no overreach"
      ],
      "technique": "Long trailers expose every droop — use a reference line.",
      "mistakes": [
        "Eyeballing a 20-foot top edge"
      ]
    },
    {
      "id": "tw-seg",
      "title": "Panel Segmentation",
      "type": "Install",
      "media": "",
      "instructions": "Map segments. Hang and QC each before the next. Maintain print continuity.",
      "tools": [
        "Segment map",
        "Registration marks"
      ],
      "safety": [
        "Manage large sheets with two people"
      ],
      "technique": "Segment long jobs for control and safety.",
      "mistakes": [
        "One impossible full-length sheet"
      ]
    },
    {
      "id": "tw-rivets",
      "title": "Rivet Row Workflow",
      "type": "Heat",
      "media": "media/photos/gallery/magenta-rivet-field-tented-heads.jpg",
      "instructions": "Hinge dry-fit. Squeegee field. Soften per TDS and set rivets individually, then post-heat per TDS.",
      "tools": [
        "Hinge tape",
        "Heat",
        "Soft tools"
      ],
      "safety": [
        "Torch stable; clear liner"
      ],
      "technique": "Alignment first, heat second.",
      "mistakes": [
        "Heating through hinge tape while aligning"
      ]
    },
    {
      "id": "tw-hinge",
      "title": "Door Hinge Workflow",
      "type": "Cut",
      "media": "media/videos/trailer/orange-side-door-recess-ladder-trim.jpg",
      "instructions": "Seat film. Cut into hinge void. Tuck margin. Heat-set per TDS. Cycle door.",
      "tools": [
        "Blades",
        "Tuck tool",
        "Heat"
      ],
      "safety": [
        "Cut into voids, not across paint"
      ],
      "technique": "Seat before cut — always.",
      "mistakes": [
        "Flush-short edges that open after shrink"
      ]
    }
  ],

  "rv-bus": [
    {
      "id": "rw-prep",
      "title": "IPA wipe & strip staging",
      "media": "media/videos/prep/magenta-strip-prep-alcohol-wipe-ready.jpg",
      "steps": [
        "Clear dust/oil from the next face under shop light",
        "Stage magenta strip, felt squeegee, and liner path",
        "Two-cloth IPA (mix per the film maker’s cleaning guide) wipe until clean and dry",
        "Soft-seat the strip; chase air to open edges"
      ]
    },
    {
      "id": "rw-ladder",
      "title": "Height & ladder safety",
      "media": "media/photos/gallery/dusty-rose-gmc-c-pillar-ladder-tuck.jpg",
      "steps": [
        "Level locked ladder; three points of contact",
        "Stage or hinge large panels from the ground when possible",
        "Keep liner scraps off ladder feet",
        "Move the ladder — do not overreach"
      ]
    },
    {
      "id": "rw-side",
      "title": "Tall side hang",
      "media": "media/videos/rv-bus/class-c-rv-stripe-walkaround-ford-e-350.jpg",
      "steps": [
        "Glass the large print field before recesses",
        "Manage vertical seam overlaps for water shed",
        "Feed channels and awning interfaces without bridging",
        "QC from ground and ladder for tents and dirt nibs"
      ]
    },
    {
      "id": "rw-rear",
      "title": "Rear panel & recesses",
      "media": "media/photos/gallery/rv-rear-orange-yellow-corner-inlays.jpg",
      "steps": [
        "Glass the main rear field first",
        "Feed plate pocket and side channels",
        "Plan relief cuts before corners tear",
        "Stage heat tools safely; clear floor scraps"
      ]
    }
  ],

  "fleet": [
    {
      "id": "fw-brand",
      "title": "Brand Alignment",
      "type": "Layout",
      "media": "media/videos/fleet/pink-caddy-wrap5.jpg",
      "instructions": "Build measurement card from unit #1. Same OEM reference points on every vehicle. Photo the standard.",
      "tools": [
        "Measurement card",
        "Camera",
        "Level"
      ],
      "safety": [
        "Standard shop safety per unit"
      ],
      "technique": "Fleet looks expensive when every unit matches — measure, don't eyeball.",
      "mistakes": [
        "Each tech inventing logo height"
      ]
    },
    {
      "id": "fw-multi",
      "title": "Multi-Vehicle Workflow",
      "type": "Install",
      "media": "",
      "instructions": "Label kits by unit. Batch prep/install when possible. Keep film-lot TDS on the cart.",
      "tools": [
        "Labels",
        "Tickets",
        "Tool cart"
      ],
      "safety": [
        "Don't block egress with staged vehicles"
      ],
      "technique": "Process discipline beats hero installs on fleets.",
      "mistakes": [
        "Mixed panels between units"
      ]
    },
    {
      "id": "fw-qc",
      "title": "Fleet QC",
      "type": "QC",
      "media": "media/photos/gallery/pink-caddy-bumper-close-up.jpg",
      "instructions": "Same checklist every unit. Distance + close inspection. Door cycles. Photo archive + lead sign-off.",
      "tools": [
        "Checklist",
        "Camera"
      ],
      "safety": [
        "Chock wheels if needed during door cycles"
      ],
      "technique": "Release only after shared QC — not vibes.",
      "mistakes": [
        "Skipping photos",
        "Inconsistent standards"
      ]
    }
  ]
};
window.WRAP911_DATA.practiceScenarios = [
  {
    "id": "prac-rivet",
    "title": "Rivet Practice",
    "icon": "🔩",
    "media": "media/photos/gallery/magenta-rivet-field-tented-heads.jpg",
    "panelDesc": "Virtual panel: commercial side with a vertical weld/rivet seam and horizontal step. Film is glassed on the flat but tented over the rivet line.",
    "skills": [
      "Identify tents",
      "TDS heat discipline",
      "Individual rivet set"
    ],
    "checklist": [
      "Confirm film brand is 3M, Avery Dennison, or BriteLine specified for the job",
      "Note bridged rivets before crushing anything",
      "Warm per TDS (no invented temperatures)",
      "Press and purge air at each rivet head",
      "Re-check for remaining tents"
    ],
    "mistakes": [
      {
        "id": "m1",
        "label": "Leave rivets bridged",
        "bad": true
      },
      {
        "id": "m2",
        "label": "Set each rivet after TDS warm-up",
        "bad": false
      },
      {
        "id": "m3",
        "label": "Melt film until glossy-wet",
        "bad": true
      },
      {
        "id": "m4",
        "label": "Stretch entire row in one pull",
        "bad": true
      }
    ],
    "quiz": [
      {
        "q": "Best action on tented rivets?",
        "choices": [
          "Warm per TDS, then set each rivet individually.",
          "Leave bridged to hide the weld.",
          "Pierce every rivet with a knife."
        ],
        "answer": 0
      },
      {
        "q": "Heat source of truth?",
        "choices": [
          "Product TDS for that exact film.",
          "A single shop rumor number.",
          "Maximum torch always."
        ],
        "answer": 0
      },
      {
        "q": "What indicates a remaining problem after setting?",
        "choices": [
          "Visible tents or air rings at rivet heads.",
          "Slight gloss matching OEM.",
          "Clean microfiber wipe."
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "prac-seam",
    "title": "Seam Cutting",
    "icon": "✂️",
    "media": "media/videos/fleet/seam-peel-rework-zest-life.jpg",
    "panelDesc": "Virtual panel: door hinge line and trim pocket. Film is seated; you must cut into the void and leave a tuck margin.",
    "skills": [
      "Seat before cut",
      "Cut into void",
      "Tuck margin"
    ],
    "checklist": [
      "Seat film into the gap first",
      "Snap a fresh blade",
      "Cut into the void — not across paint",
      "Leave about 1–2 mm tuck margin when trim allows",
      "Heat-set edge only within TDS guidance"
    ],
    "mistakes": [
      {
        "id": "m1",
        "label": "Cut before seating",
        "bad": true
      },
      {
        "id": "m2",
        "label": "Cut into void with fresh blade",
        "bad": false
      },
      {
        "id": "m3",
        "label": "Flush-short face cut",
        "bad": true
      },
      {
        "id": "m4",
        "label": "Tuck behind trim",
        "bad": false
      }
    ],
    "quiz": [
      {
        "q": "Why leave a small tuck margin?",
        "choices": [
          "Hide edge, cover substrate, reduce lift.",
          "So vinyl expands wildly without cracking.",
          "Margins are never used."
        ],
        "answer": 0
      },
      {
        "q": "When do you cut?",
        "choices": [
          "After film is seated into the pocket/gap.",
          "Before any squeegee work.",
          "Only after melting the edge."
        ],
        "answer": 0
      },
      {
        "q": "Blade path?",
        "choices": [
          "Into the void/gap, angled off paint.",
          "Across unprotected paint freely.",
          "Toward your body for leverage."
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "prac-panel-align",
    "title": "Panel Alignment",
    "icon": "📐",
    "media": "media/videos/fleet/pink-caddy-wrap3.jpg",
    "panelDesc": "Photo: rear door of a pink SUV. Gloss film on the door, with the handle recess, window trim, and chrome rocker trim in frame.",
    "skills": [
      "Horizontal registration",
      "Dry-fit",
      "Distance QC"
    ],
    "checklist": [
      "Mark shared horizontal reference",
      "Dry-fit / hinge before full peel",
      "Check band continuity across gaps",
      "Redistribute fingers — don't crush print",
      "Step-back QC before final heat lock"
    ],
    "mistakes": [
      {
        "id": "m1",
        "label": "Eyeball only, no marks",
        "bad": true
      },
      {
        "id": "m2",
        "label": "Dry-fit to shared reference",
        "bad": false
      },
      {
        "id": "m3",
        "label": "Crush printed wrinkles flat",
        "bad": true
      },
      {
        "id": "m4",
        "label": "Step-back alignment check",
        "bad": false
      }
    ],
    "quiz": [
      {
        "q": "Why check horizontal bands before heat-lock?",
        "choices": [
          "Printed graphics must stay continuous across panels.",
          "To confirm propane tank fuel only.",
          "Heat freezes alignment forever with no lift possible."
        ],
        "answer": 0
      },
      {
        "q": "Fingers on patterned film?",
        "choices": [
          "Lift and redistribute, then squeegee.",
          "Smash flat immediately.",
          "Ignore — post-heat fixes creases."
        ],
        "answer": 0
      },
      {
        "q": "Fleet/multi-panel truth?",
        "choices": [
          "Shared measurement beats eyeballing.",
          "Each door can have its own logo height.",
          "Alignment only matters on glass."
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "prac-recess",
    "title": "Recess Practice",
    "icon": "🌀",
    "media": "media/videos/architectural/gloss-recess-glass-out-yellow-squeegee.jpg",
    "panelDesc": "Virtual corrugated roof/upper panel: film glassed on ridges with long air tunnels over channels. Foam roller staged.",
    "skills": [
      "Glass first",
      "Soft-tool feed",
      "Air escape path"
    ],
    "checklist": [
      "Glass high points before committing recesses",
      "Walk fingers to an open edge",
      "Choose foam roller/soft pad over hard blade",
      "Feed one channel at a time",
      "Overlap strokes for air escape"
    ],
    "mistakes": [
      {
        "id": "m1",
        "label": "Hard-squeegee tunnel centers",
        "bad": true
      },
      {
        "id": "m2",
        "label": "Foam-roll feed into channel",
        "bad": false
      },
      {
        "id": "m3",
        "label": "Bridge-and-stretch deep corrugation",
        "bad": true
      },
      {
        "id": "m4",
        "label": "Melt vinyl into channel",
        "bad": true
      }
    ],
    "quiz": [
      {
        "q": "Correct tool move on bridged channels?",
        "choices": [
          "Feed with foam roller/soft pad; let air escape.",
          "Hard center stroke flat.",
          "Melt film into the recess."
        ],
        "answer": 0
      },
      {
        "q": "Why not bridge-and-stretch deep recesses?",
        "choices": [
          "Pop-back and stress when film recovers.",
          "It always looks glossier.",
          "Corrugations should stay bridged forever."
        ],
        "answer": 0
      },
      {
        "q": "Sequence?",
        "choices": [
          "Glass highs, manage fingers, then feed recesses.",
          "Recesses first, glass later.",
          "Trim first, install second."
        ],
        "answer": 0
      }
    ]
  }
];
window.WRAP911_DATA.badges = [
  {
    "id": "badge-bt-rollup",
    "title": "Class C Walkaround",
    "icon": "🚪",
    "lessonId": "bt-rollup-door"
  },
  {
    "id": "badge-bt-prep",
    "title": "Prep Surgeon",
    "icon": "🧽",
    "lessonId": "bt-prep-cleaning"
  },
  {
    "id": "badge-van-recess",
    "title": "Recess Feeder",
    "icon": "🌀",
    "lessonId": "van-deep-recess"
  },
  {
    "id": "badge-van-slide",
    "title": "Slider Aligned",
    "icon": "↔️",
    "lessonId": "van-sliding-door"
  },
  {
    "id": "badge-van-roof",
    "title": "Roof Safe",
    "icon": "🪜",
    "lessonId": "van-roof-safety"
  },
  {
    "id": "badge-van-hinge",
    "title": "Hinge Mapper",
    "icon": "🔗",
    "lessonId": "van-rear-hinge"
  },
  {
    "id": "badge-sf-wet",
    "title": "Dry Soft-Seat",
    "icon": "💧",
    "lessonId": "sf-wet-install"
  },
  {
    "id": "badge-sf-perf",
    "title": "Architectural Panel",
    "icon": "🪟",
    "lessonId": "sf-perf-film"
  },
  {
    "id": "badge-sf-multipane",
    "title": "Cubby Registration",
    "icon": "▦",
    "lessonId": "sf-multipane"
  },
  {
    "id": "badge-sf-weather",
    "title": "Corner Trim",
    "icon": "🌦️",
    "lessonId": "sf-weather"
  },
  {
    "id": "badge-tr-rivets",
    "title": "Trailer Rivets",
    "icon": "⛓️",
    "lessonId": "tr-rivet-rows"
  },
  {
    "id": "badge-tr-roof",
    "title": "Roofline True",
    "icon": "📏",
    "lessonId": "tr-roofline"
  },
  {
    "id": "badge-tr-hinge",
    "title": "Hinge Cutter",
    "icon": "✂️",
    "lessonId": "tr-door-hinge"
  },
  {
    "id": "badge-tr-seg",
    "title": "Segment Planner",
    "icon": "🧩",
    "lessonId": "tr-panel-seg"
  },
  {
    "id": "badge-fl-align",
    "title": "Fleet Aligner",
    "icon": "📐",
    "lessonId": "fl-alignment"
  },
  {
    "id": "badge-fl-multi",
    "title": "Multi-Unit Flow",
    "icon": "🅿️",
    "lessonId": "fl-multi-vehicle"
  },
  {
    "id": "badge-fl-qc",
    "title": "Fleet QC",
    "icon": "✅",
    "lessonId": "fl-qc"
  },
  {
    "id": "badge-prac-rivet",
    "title": "Rivet Drilled",
    "icon": "🎯",
    "practiceId": "prac-rivet"
  },
  {
    "id": "badge-prac-seam",
    "title": "Seam Sharp",
    "icon": "🎯",
    "practiceId": "prac-seam"
  },
  {
    "id": "badge-prac-align",
    "title": "Alignment Drilled",
    "icon": "🎯",
    "practiceId": "prac-panel-align"
  },
  {
    "id": "badge-prac-recess",
    "title": "Recess Drilled",
    "icon": "🎯",
    "practiceId": "prac-recess"
  },
  {
    "id": "badge-van-squeegee",
    "title": "Stroke Control",
    "icon": "🧹",
    "lessonId": "van-squeegee-strokes"
  },
  {
    "id": "badge-fl-paint",
    "title": "Paint Checker",
    "icon": "🧪",
    "lessonId": "fl-paint-check"
  },
  {
    "id": "badge-tr-outgas",
    "title": "Gas Check",
    "icon": "🫧",
    "lessonId": "tr-outgas-check"
  },
  {
    "id": "badge-tr-dry",
    "title": "Dry Seams",
    "icon": "💨",
    "lessonId": "tr-seam-moisture"
  },
  {
    "id": "badge-sf-knifeless",
    "title": "Clean Line",
    "icon": "🧵",
    "lessonId": "sf-knifeless-lead"
  },
  {
    "id": "badge-van-wrinkle",
    "title": "Crease Saver",
    "icon": "🪄",
    "lessonId": "van-wrinkle-recovery"
  },
  {
    "id": "badge-rv-exits",
    "title": "Exit Clear",
    "icon": "🚨",
    "lessonId": "rv-emergency-exits"
  },
  {
    "id": "badge-sf-glass",
    "title": "Glass Clean",
    "icon": "🪟",
    "lessonId": "sf-glass-graphics"
  },
  {
    "id": "badge-fl-removal",
    "title": "Clean Pull",
    "icon": "🧲",
    "lessonId": "fl-old-graphic-removal"
  },
  {
    "id": "badge-fl-aftercare",
    "title": "Clean Handoff",
    "icon": "📋",
    "lessonId": "fl-release-aftercare"
  },
  {
    "id": "badge-rv-solo",
    "title": "Solo Hang",
    "icon": "🧲",
    "lessonId": "rv-solo-panel-hang"
  },
  {
    "id": "badge-tr-bay",
    "title": "Bay Ready",
    "icon": "🌡️",
    "lessonId": "tr-bay-conditions"
  },
  {
    "id": "badge-fl-cabdoor",
    "title": "Door Straight",
    "icon": "🚪",
    "lessonId": "fl-cab-door-layout"
  },
  {
    "id": "badge-fl-walk",
    "title": "On Record",
    "icon": "📸",
    "lessonId": "fl-prestart-walkaround"
  },
  {
    "id": "badge-van-bubble",
    "title": "Bubble Reader",
    "icon": "🔍",
    "lessonId": "van-bubble-triage"
  }
];
window.WRAP911_DATA.VIDEO_CATALOG = [
  {
    "id": "v-mid-3886",
    "access": "paid",
    "title": "D-pillar and taillight, mid-install",
    "category": "Van",
    "subcategory": "Doors",
    "type": "clip",
    "src": "media/videos/van/d-pillar-taillight-mid-install.mp4",
    "still": "",
    "driveId": "1V1MktyAZKFfoGLar8pmhhVuHR0or2aCx",
    "recommendedModule": "van-rear-hinge",
    "recommendedWorkflow": "vw-hinge",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~3.5s). Dusty-rose film around D-pillar / taillight; alcohol + microfiber on the bumper. Edge/light install. Follow product TDS for any heat."
  },
  {
    "id": "v-mid-697405",
    "access": "paid",
    "title": "Fleet van seam tuck",
    "category": "Fleet",
    "subcategory": "Seams",
    "type": "clip",
    "src": "media/videos/fleet/fleet-van-seam-tuck.mp4",
    "still": "",
    "driveId": "1w4unGpH5qhXNpGUGFXYFbe0rtW1k_Lfq",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "fw-brand",
    "recommendedPractice": "prac-seam",
    "note": "Shop clip (~17s). Blue fleet van graphics; tuck a stripe/edge into the body line. Side-panel finish / seam tuck."
  },
  {
    "id": "v-mid-7685",
    "access": "paid",
    "title": "Box interior — edge knife trim",
    "category": "Storefront/Architectural",
    "subcategory": "Trim",
    "type": "clip",
    "src": "media/videos/architectural/pink-box-interior-edge-knife-trim.mp4",
    "still": "",
    "driveId": "1dF15MSsV-cJZBVghBQzoVs8YI59vc34O",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "prac-seam",
    "note": "Shop clip (~14s). Shop POV of lining a plywood display/fixture box with glossy magenta (hot-pink) film. Installer knives excess at the top rim after the floor and one wall are already covered. Pre-cut magenta rectangles sit on the bench. 3M Controltac liner appears later in the same job series. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-7688",
    "access": "paid",
    "title": "Strip prep — alcohol wipe, ready to lay",
    "category": "Prep",
    "subcategory": "Material Prep",
    "type": "clip",
    "src": "media/videos/prep/magenta-strip-prep-alcohol-wipe-ready.mp4",
    "still": "",
    "driveId": "1Bpo2VGD9RNCpBtSNibz73UFbbEbfr5j2",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "",
    "note": "Shop clip (~12s). Installer handles a long glossy magenta strip over the bench with IPA spray bottle and white/yellow felt squeegee visible. Same plywood box job — preparing wall strips after floor work. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-7689",
    "access": "paid",
    "title": "Magenta box floor — 3M Controltac liner peel",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/controltac-liner-peel-box-floor-hang.mp4",
    "still": "media/videos/architectural/controltac-liner-peel-box-floor-hang.jpg",
    "driveId": "1BTZTwmd1vGody0rFOEzwwDaUVLKOxPNj",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "prac-panel-align",
    "note": "Shop clip (~26s). Close-up liner peel of glossy magenta film into a plywood box floor. White liner shows 3M Controltac Graphic Marking System branding. Follow the film TDS for any heat."
  },
  {
    "id": "v-mid-7690",
    "access": "paid",
    "title": "Deep corner tuck with felt squeegee",
    "category": "Storefront/Architectural",
    "subcategory": "Recesses",
    "type": "clip",
    "src": "media/videos/architectural/deep-corner-tuck-felt-squeegee.mp4",
    "still": "",
    "driveId": "1ailT4zp3UJNXfVuw98dgtkf9P3U7FDZO",
    "recommendedModule": "van-deep-recess",
    "recommendedWorkflow": "vw-recess",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~32s). Installer tucks glossy magenta film into a deep three-way interior corner of the fixture box using a white squeegee with yellow/tan felt buffer. Manages bridging/fingers at the vertex. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-7692",
    "access": "paid",
    "title": "Inner wall squeegee — 3M Controltac",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/inner-wall-squeegee-3m-controltac-scraps.mp4",
    "still": "",
    "driveId": "1_vTv8TBdX-xJya8HqWO07L1lLQARkTCy",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~18s). Squeegeeing magenta film up an interior wall/corner. Discarded liner clearly shows 3M Controltac. Yellow detail tool rests on the floor panel; plotter and vinyl racks in background. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-7694",
    "access": "paid",
    "title": "Overlay peel on a base layer stack",
    "category": "Prep",
    "subcategory": "Material Prep",
    "type": "clip",
    "src": "media/videos/prep/grey-overlay-peel-magenta-base-stack.mp4",
    "still": "media/videos/prep/grey-overlay-peel-magenta-base-stack.jpg",
    "driveId": "1PWLm_cTNjuGmMWRCHOSRnn2UohGRG64_",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "",
    "note": "Shop clip (~3s). Very short clip: hand peels a matte/satin grey film piece relative to glossy magenta sheets on the bench — accent/stack prep for the same fixture job. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-7695",
    "access": "paid",
    "title": "Strip handling — weeding stage",
    "category": "Prep",
    "subcategory": "Material Prep",
    "type": "clip",
    "src": "media/videos/prep/strip-handling-weeding-stage.mp4",
    "still": "",
    "driveId": "1CmM6RjkyqdUMAWCEugLdRS5vyfqxzKnV",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "",
    "note": "Shop clip (~7s). Handling long glossy magenta strips and staging pre-cuts near the wide-format cutter. Mix of liner peel into the box and bench weeding/organization. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-7696",
    "access": "paid",
    "title": "Magenta box — glass out a deep recess",
    "category": "Storefront/Architectural",
    "subcategory": "Recesses",
    "type": "clip",
    "src": "media/videos/architectural/gloss-recess-glass-out-yellow-squeegee.mp4",
    "still": "media/videos/architectural/gloss-recess-glass-out-yellow-squeegee.jpg",
    "driveId": "1Szl_weYXa9OCYBku-7iSa6IQSAjmvMBG",
    "recommendedModule": "van-deep-recess",
    "recommendedWorkflow": "vw-recess",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~45s trimmed). Tensioning glossy magenta film and seating it into a deep box recess with a yellow squeegee. Follow the film TDS for any heat."
  },
  {
    "id": "v-mid-7697",
    "access": "paid",
    "title": "Magenta box — corner tuck and relief cut",
    "category": "Storefront/Architectural",
    "subcategory": "Trim",
    "type": "clip",
    "src": "media/videos/architectural/corner-tuck-relief-knife.mp4",
    "still": "media/videos/architectural/corner-tuck-relief-knife.jpg",
    "driveId": "1YypDVQ4thFuJF8pXOoCuepm3TtYOqphG",
    "recommendedModule": "van-deep-recess",
    "recommendedWorkflow": "vw-recess",
    "recommendedPractice": "prac-seam",
    "note": "Shop clip (~35s). Yellow corner tool seats glossy magenta film in a deep interior corner; slim knife makes a relief cut and peels the waste strip. Follow the film TDS for any heat."
  },
  {
    "id": "v-mid-7699",
    "access": "paid",
    "title": "Magenta box — hand-seat corner, knife trim",
    "category": "Storefront/Architectural",
    "subcategory": "Trim",
    "type": "clip",
    "src": "media/videos/architectural/hand-seat-corner-knife-trim.mp4",
    "still": "media/videos/architectural/hand-seat-corner-knife-trim.jpg",
    "driveId": "1fMmraoQk710YJ57tyyoM4SpAkuAXS8cJ",
    "recommendedModule": "van-deep-recess",
    "recommendedWorkflow": "vw-recess",
    "recommendedPractice": "prac-seam",
    "note": "Shop clip (~43s). Hand presses magenta film into a vertical interior corner; craft knife cuts the crease and removes the scrap. Follow the film TDS for any heat."
  },
  {
    "id": "v-mid-7701",
    "access": "paid",
    "title": "Cubbies — compare liners, finished",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/cubbies-compare-magenta-vs-white-liners.mp4",
    "still": "media/videos/architectural/cubbies-compare-magenta-vs-white-liners.jpg",
    "driveId": "1ltdkeM-WAlMdL469OFlORp-5xo2sw6_N",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "prac-panel-align",
    "note": "Shop clip (~6s). Plywood cubby fixture on orange-edged bench: one bay lined glossy magenta, adjacent bay white/satin. Training/demo of multi-bay fixture lining consistency. Follow product TDS for any heat/post-heat — do not invent temperatures."
  },
  {
    "id": "v-mid-6788",
    "access": "paid",
    "title": "Printed trailer — rivet field with magnet",
    "category": "Trailer",
    "subcategory": "Rivets",
    "type": "clip",
    "src": "media/videos/trailer/magenta-rivet-field-tented-heads.mp4",
    "still": "media/videos/trailer/magenta-rivet-field-tented-heads.jpg",
    "driveId": "1kl1IJtrS_u21qfn8E1GevF0rtrMOBq1T",
    "recommendedModule": "tr-rivet-rows",
    "recommendedWorkflow": "tw-rivets",
    "recommendedPractice": "prac-rivet",
    "note": "Shop clip (~8s). Close-up of printed pink/orange/grey stripe film over rivet heads; yellow crescent magnet sweeps the field. Follow the film TDS for any heat."
  },
  {
    "id": "v-mid-0020",
    "access": "paid",
    "title": "Liftgate recess tuck",
    "category": "Van",
    "subcategory": "Doors",
    "type": "clip",
    "src": "media/videos/van/white-liftgate-recess-tuck.mp4",
    "still": "",
    "driveId": "13B_2gyGkHI9AHAHlea6XwyipLhRQ1tf8",
    "recommendedModule": "van-rear-hinge",
    "recommendedWorkflow": "vw-hinge",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~34s). Installer tucks white film into the rear liftgate license-plate recess and around chrome trim on a white SUV. Shows mid-install finger work with loose edges still hanging. Follow product TDS for any heat — no invented temperatures."
  },
  {
    "id": "v-mid-3884",
    "access": "paid",
    "title": "Dusty-rose GMC — C-pillar tuck from the ladder",
    "category": "Fleet",
    "subcategory": "Doors",
    "type": "clip",
    "src": "media/videos/fleet/dusty-rose-gmc-c-pillar-ladder-tuck.mp4",
    "still": "media/videos/fleet/dusty-rose-gmc-c-pillar-ladder-tuck.jpg",
    "driveId": "1bFtjkKr3iGsnReQXsjgq6Pvgjf8gcnlD",
    "recommendedModule": "van-rear-hinge",
    "recommendedWorkflow": "vw-hinge",
    "recommendedPractice": "prac-seam",
    "note": "Shop clip (~38s). Installer on a step stool tucks dusty-rose film into the upper C-pillar and roof-rail area on a black GMC SUV with the rear door open. Follow the film TDS for any heat."
  },
  {
    "id": "v-mid-3885",
    "access": "paid",
    "title": "GMC chrome trim finish",
    "category": "Fleet",
    "subcategory": "QC",
    "type": "clip",
    "src": "media/videos/fleet/dusty-rose-gmc-chrome-trim-finish.mp4",
    "still": "",
    "driveId": "1nQxaU--wDlpyK4OpmziUhOeo1w96NjKV",
    "recommendedModule": "fl-qc",
    "recommendedWorkflow": "fw-qc",
    "recommendedPractice": "",
    "note": "Shop clip (~26s). Close finish look at dusty-rose panels meeting horizontal/vertical chrome trim on GMC SUV. QC for tuck quality and reflection cleanliness. Same dusty-rose series. Follow product TDS — no invented temperatures."
  },
  {
    "id": "v-mid-5540",
    "access": "paid",
    "title": "Carbon-pattern bumper recess seat",
    "category": "Van",
    "subcategory": "Recesses",
    "type": "clip",
    "src": "media/videos/van/carbon-fiber-pattern-bumper-recess-seat.mp4",
    "still": "",
    "driveId": "1_QfEua--lFYmYsdwDQIBfvqczwNj79Km",
    "recommendedModule": "van-deep-recess",
    "recommendedWorkflow": "vw-recess",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~31s). Gloss carbon-fiber–pattern vinyl seating into a rear bumper recess beside mesh vent; excess film still bunched. Texture film in a pocket/recess. Follow product TDS — no invented temperatures."
  },
  {
    "id": "v-mid-8962",
    "access": "paid",
    "title": "Tall trailer side hang from the ladder",
    "category": "Trailer",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/trailer/orange-99-month-ladder-tall-side-hang.mp4",
    "still": "",
    "driveId": "17GSt98CbB22u6IXx3SW15OA4OMYdf_sX",
    "recommendedModule": "tr-roofline",
    "recommendedWorkflow": "tw-roof",
    "recommendedPractice": "prac-panel-align",
    "note": "Shop clip (~26s). Installer on A-frame ladder works tall orange graphic with white '99' / MONTH lettering; 3M liner/roll visible nearby. Tall-side ladder safety + large panel hang. Follow 3M product TDS — no invented temperatures."
  },
  {
    "id": "v-mid-8974",
    "access": "paid",
    "title": "Side door recess — trim from the ladder",
    "category": "Trailer",
    "subcategory": "Doors",
    "type": "clip",
    "src": "media/videos/trailer/orange-side-door-recess-ladder-trim.mp4",
    "still": "",
    "driveId": "1K9efD7TOOoJQKv4-974pAe0XrjpvhfiF",
    "recommendedModule": "tr-door-hinge",
    "recommendedWorkflow": "tw-hinge",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~24s). Installer on ladder seats/trims orange/red film into a side door recess; heat gun staged on ladder; cart with tape/sealant nearby. Tall commercial door detail. Related to IMG_8962/8965 series. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-mid-1039",
    "access": "paid",
    "title": "Class C RV — finished stripe walkaround",
    "category": "RV/Bus",
    "subcategory": "QC",
    "type": "clip",
    "src": "media/videos/rv-bus/class-c-rv-stripe-walkaround-ford-e-350.mp4",
    "still": "media/videos/rv-bus/class-c-rv-stripe-walkaround-ford-e-350.jpg",
    "driveId": "1j729uUuKImAECzbpusZpYGY-qT7UcYO7",
    "recommendedModule": "tr-panel-seg",
    "recommendedWorkflow": "tw-seg",
    "recommendedPractice": "prac-panel-align",
    "note": "Shop clip (~33s). Outdoor walkaround of a finished Class C motorhome on a Ford E-series cab with horizontal blue and yellow stripe graphics aligned across cab, body, doors, and rear. No heat in frame."
  },
  {
    "id": "v-mid-6796",
    "access": "paid",
    "title": "Hardware cutout and edge tuck",
    "category": "Trailer",
    "subcategory": "Trim",
    "type": "clip",
    "src": "media/videos/trailer/magenta-series-hardware-cutout-edge-tuck.mp4",
    "still": "",
    "driveId": "13sqysxygzWtiBkIdo4KyUqpWptPeY24x",
    "recommendedModule": "tr-door-hinge",
    "recommendedWorkflow": "tw-hinge",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~13s). Tight detail on glossy magenta/red film around a hardware cutout and brushed-metal trim; finger work at the recessed edge. Same magenta trailer series as IMG_6788–6797. Follow product TDS — no invented temperatures."
  },
  {
    "id": "v-mid-8971",
    "access": "paid",
    "title": "Roofline seat from the ladder",
    "category": "Trailer",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/trailer/orange-99-month-ladder-roofline-seat.mp4",
    "still": "",
    "driveId": "1yRVtPu5rYxpbs54zQxCmpFeltJsSapnL",
    "recommendedModule": "tr-roofline",
    "recommendedWorkflow": "tw-roof",
    "recommendedPractice": "prac-panel-align",
    "note": "Shop clip (~37s). Installer on step ladder seats the upper edge of the orange '99 MONTH' tall-side graphic; geometric black/grey graphics remain on the adjacent panel. Ladder height + upper-edge hang. Same series as IMG_8962. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-translucent-vinyl-1bidzr",
    "access": "paid",
    "title": "Translucent vinyl",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/translucent-vinyl.mp4",
    "still": "media/videos/prep/translucent-vinyl.jpg",
    "driveId": "1bidzrzK1-2jZkEy55ZnpvBS2tko4wv2Q",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~25s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-vinyl-removal-1Wvo1G",
    "access": "paid",
    "title": "Vinyl removal",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/vinyl-removal.mp4",
    "still": "media/videos/prep/vinyl-removal.jpg",
    "driveId": "1Wvo1GloDBsZHicdzeZiJtd5KLS4j2Xnr",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~44s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-rear-vehicle-gate-wrap-11EhrJ",
    "access": "free",
    "title": "Rear vehicle gate wrap",
    "category": "Van",
    "subcategory": "Doors",
    "type": "clip",
    "src": "media/videos/van/rear-vehicle-gate-wrap.mp4",
    "still": "media/videos/van/rear-vehicle-gate-wrap.jpg",
    "driveId": "11EhrJDu6tEYAPVFgt9F-VKivcVDh1nN9",
    "recommendedModule": "van-rear-hinge",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~34s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-handling-vinyl-1riO1q",
    "access": "paid",
    "title": "Handling vinyl",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/handling-vinyl.mp4",
    "still": "",
    "driveId": "1riO1qZAibX3kG_KRJ04qe2X4FvHIfNl0",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~44s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-corngraphic-1_ycBu",
    "access": "free",
    "title": "Corn graphic — QC check",
    "category": "QC",
    "subcategory": "Inspection",
    "type": "clip",
    "src": "media/videos/qc/corngraphic.mp4",
    "still": "media/videos/qc/corngraphic.jpg",
    "driveId": "1_ycBuzOVP1JsR9K8C3MKsI8kzJYw2BbT",
    "recommendedModule": "fl-qc",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~14s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-showing-rivets-1r6aYA",
    "access": "paid",
    "title": "Showing rivets",
    "category": "Trailer",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/trailer/showing-rivets.mp4",
    "still": "",
    "driveId": "1r6aYArm88fTRRBjUuYKddXp1XAQnETWA",
    "recommendedModule": "tr-panel-seg",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~47s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-smith-field-food-truck-12d1m0",
    "access": "paid",
    "title": "Food truck wrap",
    "category": "RV/Bus",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/rv-bus/smith-field-food-truck.mp4",
    "still": "",
    "driveId": "12d1m0bWje4zwlutN7oJ0SWTNPV1PiXQF",
    "recommendedModule": "tr-panel-seg",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~54s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-blue-rv-wrap-1Ckzyv",
    "access": "paid",
    "title": "Blue RV wrap",
    "category": "RV/Bus",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/rv-bus/blue-rv-wrap.mp4",
    "still": "",
    "driveId": "1CkzyvCjuVVYlp8ZYRdv8F5tkz2ATPMnP",
    "recommendedModule": "tr-panel-seg",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~33s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-satin-wrap-cherokee-1y2x7R",
    "access": "paid",
    "title": "Satin wrap — Cherokee",
    "category": "Fleet",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/fleet/satin-wrap-cherokee.mp4",
    "still": "media/videos/fleet/satin-wrap-cherokee.jpg",
    "driveId": "1y2-7RUBxWyZ0lO6ftxSthNrVz_AW3jtK",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~36s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-cutting-vinyl-4-12OuH3",
    "access": "paid",
    "title": "Cutting vinyl 4",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/cutting-vinyl-4.mp4",
    "still": "media/videos/prep/cutting-vinyl-4.jpg",
    "driveId": "12OuH3Nv5LORdkmLJumDua3dDvOSi6JnC",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~16s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-cabinet-done-1Shu3T",
    "access": "free",
    "title": "Wrapped cabinet panel",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/cabinet-done.mp4",
    "still": "media/videos/architectural/cabinet-done.jpg",
    "driveId": "1Shu3TZfBBYeKiIdqtzY9FbqsbmuEF5yZ",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~6s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-cutting-vinyl-6-1WQRED",
    "access": "paid",
    "title": "Cutting vinyl 6",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/cutting-vinyl-6.mp4",
    "still": "media/videos/prep/cutting-vinyl-6.jpg",
    "driveId": "1WQREDWolBMkJaN9Mb1DIWbJ9za-ifWGw",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~23s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-vinyl-cabinet-installed-1kTrGV",
    "access": "paid",
    "title": "Vinyl cabinet installed",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/vinyl-cabinet-installed.mp4",
    "still": "media/videos/architectural/vinyl-cabinet-installed.jpg",
    "driveId": "1kTrGVvsjpsjffwr2ZdS8ECRtYlh0vB8N",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~1s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-vinyl-oncabinet8-18oCVi",
    "access": "paid",
    "title": "Cabinet wrap — part 8",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/vinyl-oncabinet8.mp4",
    "still": "media/videos/architectural/vinyl-oncabinet8.jpg",
    "driveId": "18oCVik7pOCeyoq1iEFnobbsHVGjDuyPk",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~5s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-torch-in-vinyl-3-1uAbFN",
    "access": "paid",
    "title": "Torch in vinyl 3",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/torch-in-vinyl-3.mp4",
    "still": "media/videos/prep/torch-in-vinyl-3.jpg",
    "driveId": "1uAbFNTKY1PaLVU9z5uei4byw6BRd-gWO",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~10s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-vinyl-cutting1-1SZrR5",
    "access": "paid",
    "title": "Cutting vinyl 1",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/vinyl-cutting1.mp4",
    "still": "media/videos/prep/vinyl-cutting1.jpg",
    "driveId": "1SZrR5XeJH-o84DBfr8XoOHnzYGH639ud",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~9s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-stroke-of-the-squeegee-1xetub",
    "access": "free",
    "title": "Stroke of the squeegee",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/stroke-of-the-squeegee.mp4",
    "still": "media/videos/prep/stroke-of-the-squeegee.jpg",
    "driveId": "1-etubtqMFwgZZ8EtycZ7fTcXXTnlj2IN",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~14s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-trailer-rivets-and-marker-li-1WwwZf",
    "access": "free",
    "title": "Marker light, cut it out",
    "category": "Trailer",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/trailer/trailer-rivets-and-marker-lights.mp4",
    "still": "media/videos/trailer/trailer-rivets-and-marker-lights.jpg",
    "driveId": "1WwwZfoYjEvKYfeMQ8Knic-Aj6f7A2xaC",
    "recommendedModule": "tr-panel-seg",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip. Gold Controltac over a round marker light. The light gets cut out. Not a rivet row. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-torch-on-vinyl1-1NfBta",
    "access": "paid",
    "title": "Torch on vinyl 1",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/torch-on-vinyl1.mp4",
    "still": "media/videos/prep/torch-on-vinyl1.jpg",
    "driveId": "1NfBtalqEf9--ZYZ_FpVcxqFQsnV33wdn",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~41s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-torch-on-vinyl2-1Tk1xt",
    "access": "paid",
    "title": "Torch on vinyl 2",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/torch-on-vinyl2.mp4",
    "still": "media/videos/prep/torch-on-vinyl2.jpg",
    "driveId": "1Tk1xt2ToQ_z5kZSwvSnVh0oSf6VbvWEN",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~36s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-vinyl-squeegee-sequence-1j5VJF",
    "access": "paid",
    "title": "Vinyl squeegee sequence",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/vinyl-squeegee-sequence.mp4",
    "still": "media/videos/prep/vinyl-squeegee-sequence.jpg",
    "driveId": "1j5VJFrWS8IgulGu_UuS4HNmMj0xEzxiJ",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~45s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-wrapping-around-trailer-mark-1Y3WJb",
    "access": "paid",
    "title": "Wrapping around a trailer marker light",
    "category": "Trailer",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/trailer/wrapping-around-trailer-marking-light.mp4",
    "still": "media/videos/trailer/wrapping-around-trailer-marking-light.jpg",
    "driveId": "1Y3WJbr2bYH_FfYJM423zPnSchMcnZJoU",
    "recommendedModule": "tr-panel-seg",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~52s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-pink-wrap-caddy-1-1G1W_l",
    "access": "free",
    "title": "Pink Caddy wrap 1",
    "category": "Fleet",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/fleet/pink-wrap-caddy-1.mp4",
    "still": "media/videos/fleet/pink-wrap-caddy-1.jpg",
    "driveId": "1G1W_lClht6BEoak33x2mONxj77fIg0ol",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~0s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-pink-caddy-wrap5-1CBWZ0",
    "access": "paid",
    "title": "Pink Caddy wrap 5",
    "category": "Fleet",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/fleet/pink-caddy-wrap5.mp4",
    "still": "media/videos/fleet/pink-caddy-wrap5.jpg",
    "driveId": "1CBWZ073UfRIwlu20meT7dqrSx-t_-V7M",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~14s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-dull-blade-cut-1RslTS",
    "access": "free",
    "title": "Dull blade cut",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/dull-blade-cut.mp4",
    "still": "media/videos/prep/dull-blade-cut.jpg",
    "driveId": "1RslTSyDywRj-rDdVGLoR5g_JF0fMSuhZ",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~3s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-cutting-vinyl3-1GT3fB",
    "access": "paid",
    "title": "Cutting vinyl 3",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/cutting-vinyl3.mp4",
    "still": "media/videos/prep/cutting-vinyl3.jpg",
    "driveId": "1GT3fBkCOkL5j38Y-3Dw7MZgROmLJGuDJ",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~9s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-cutting-vinyl-5-15wD6M",
    "access": "paid",
    "title": "Cutting vinyl 5",
    "category": "Prep",
    "subcategory": "Technique",
    "type": "clip",
    "src": "media/videos/prep/cutting-vinyl-5.mp4",
    "still": "media/videos/prep/cutting-vinyl-5.jpg",
    "driveId": "15wD6MzFfSABBvctCCWGxec6C-0B71clA",
    "recommendedModule": "bt-prep-cleaning",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~3s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-pink-caddy-wrap3-1bs6tn",
    "access": "paid",
    "title": "Pink SUV rear door",
    "category": "Fleet",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/fleet/pink-caddy-wrap3.mp4",
    "still": "media/videos/fleet/pink-caddy-wrap3.jpg",
    "driveId": "1bs6tnkd4WBq53cERmZf2Xcvs9fNsqfD7",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~11s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-pink-caddy-wrap4-1A3qMJ",
    "access": "paid",
    "title": "Pink Caddy wrap 4",
    "category": "Fleet",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/fleet/pink-caddy-wrap4.mp4",
    "still": "media/videos/fleet/pink-caddy-wrap4.jpg",
    "driveId": "1A3qMJnkCAoNh2IgkZatTAOJfDfjXpY8g",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~13s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-wall-wrap-sque-14Wtby",
    "access": "free",
    "title": "Wall wrap — squeegee sequence",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-wrap-squeegee-sequence.mp4",
    "still": "media/videos/architectural/architectural-wall-wrap-squeegee-sequence.jpg",
    "driveId": "14WtbyH_BsFy7oe-j0B4DF-JKpwaSynF6",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~19s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-vinyl-panel-pr-13pihm",
    "access": "paid",
    "title": "Wall panel — pre-install prep",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-vinyl-panel-pre-install-prep.mp4",
    "still": "",
    "driveId": "13pihmIzFSlmdKA3wVOjBfXOmQVF3MEY8",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~31s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-panel-cutting--1bucxT",
    "access": "paid",
    "title": "Wall panel — trim excess after install 1",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-1.mp4",
    "still": "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-1.jpg",
    "driveId": "1bucxT6ih_xT2KGmL6cCqAN9UKD36bdnn",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~24s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-panel-cutting--1qn3lV",
    "access": "paid",
    "title": "Wall panel — trim excess after install 2",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-2.mp4",
    "still": "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-2.jpg",
    "driveId": "1qn3lVw7fKZt_0jGJJAjU6pZ00ngoGjKE",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~12s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-wall-vinyl-pan-1_jsQ7",
    "access": "paid",
    "title": "Wall panel — heat out the fingers",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-vinyl-panel-using-heat-to-remove-fingers.mp4",
    "still": "media/videos/architectural/architectural-wall-vinyl-panel-using-heat-to-remove-fingers.jpg",
    "driveId": "1_jsQ7dAkea2VfMiK1WAljhmLAo0fNHZ_",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~40s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-wrap-cutting-a-1otK4E",
    "access": "paid",
    "title": "Wood-grain panel — cut and tuck at piano hinge",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wrap-cutting-around-hinges.mp4",
    "still": "media/videos/architectural/architectural-wrap-cutting-around-hinges.jpg",
    "driveId": "1otK4E0_yIUhe5dvSZ03mpXjhhuhlc5vY",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~36s). Same wood-grain job. Knife trims film along a long silver piano hinge; blue squeegee tucks the edge into the hinge gap. Follow the film TDS for any heat."
  },
  {
    "id": "v-named-architectural-wall-panel-wra-1mdavr",
    "access": "paid",
    "title": "Wall panel — post-heat 2",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-panel-wrap-post-heat-2.mp4",
    "still": "",
    "driveId": "1mdavrLKPxaPII3KpiKVpa3cPDsfO-uw8",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~45s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-wall-wrap-18yx_q",
    "access": "paid",
    "title": "Architectural wall wrap",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-wrap.mp4",
    "still": "media/videos/architectural/architectural-wall-wrap.jpg",
    "driveId": "18yx_qjVv6yohIrq_Q2I0uYBcUUGD9zqk",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~20s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-named-architectural-post-heating-v-1FFpMa",
    "access": "paid",
    "title": "Wood-grain wall — torch post-heat",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-post-heating-vinyl-2.mp4",
    "still": "media/videos/architectural/architectural-post-heating-vinyl-2.jpg",
    "driveId": "1FFpMabcX9LxxSkJjhKdgy2SwE_46Wsqt",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~42s trimmed). Handheld propane torch post-heats grey wood-grain wall film across flat faces and recessed grooves. Follow the film TDS — do not invent temperatures."
  },
  {
    "id": "v-named-post-heat-panel-1-10LIlU",
    "access": "paid",
    "title": "Wood-grain wall — heat gun into plank grooves",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/post-heat-panel-1.mp4",
    "still": "media/videos/architectural/post-heat-panel-1.jpg",
    "driveId": "10LIlU-xcVB5j3FqBuxBPF4lmXZoxnk9O",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~30s). Heat gun softens distressed wood-grain film; blue squeegee presses film into vertical plank recesses. Follow the film TDS — do not invent temperatures."
  },
  {
    "id": "v-named-architectural-cutting-vinyl--1NXkcT",
    "access": "paid",
    "title": "Wood-grain wall — knife trim into plank recess",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-cutting-vinyl-around-hinges.mp4",
    "still": "media/videos/architectural/architectural-cutting-vinyl-around-hinges.jpg",
    "driveId": "1NXkcT7HqQeJB7VlNK_81S2TtPp2Dtz57",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~38s). Distressed grey wood-grain architectural film. Installer knives a vertical cut into a recessed plank groove, then peels the narrow waste strip. Blue squeegee seats the edge. Follow the film TDS for any heat — do not invent temperatures."
  },
  {
    "id": "v-named-architectural-wall-wrap-pane-1dNBb4",
    "access": "paid",
    "title": "Wood-grain wall — squeegee stroke sequence",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-wrap-panel-squeegeeing-styles.mp4",
    "still": "media/videos/architectural/architectural-wall-wrap-panel-squeegeeing-styles.jpg",
    "driveId": "1dNBb49FDPg34i5ppfEy_22VwhV1EYTRp",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~45s trimmed). Blue felt-edge squeegee works distressed wood-grain film on a flat interior wall, stroking along the vertical plank grain. Follow the film TDS for any heat."
  },
  {
    "id": "v-named-architectural-wall-panel-ins-1V50KW",
    "access": "paid",
    "title": "Wall panel — dust and tack",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-panel-install-dust-tack.mp4",
    "still": "",
    "driveId": "1V50KW_CC1gt5mwJ2COcEh2rvJXqHW8qt",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Shop clip (~113s). Named Drive ingest 2026-09-22. Follow film TDS — no invented temperatures."
  },
  {
    "id": "v-271-kiosk-brick",
    "access": "paid",
    "title": "Kiosk panel — brick film hang, heat, knife trim",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/kiosk-brick-film-corner-knife-trim.mp4",
    "still": "media/videos/architectural/kiosk-brick-film-corner-knife-trim.jpg",
    "driveId": "",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "prac-panel-align",
    "note": "Shop clip (~26s). Installer peels liner and hangs black brick-pattern film on a tall flat metal kiosk panel, squeegees with a red tool, post-heats with a torch, then knives the vertical edge. Follow the film TDS for any heat."
  },
  {
    "id": "v-284-wall-graphic-brick-panel-install",
    "access": "paid",
    "title": "Architectural wall graphic: brick panel install",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/architectural-wall-graphic-brick-panel-install.mp4",
    "still": "media/videos/architectural/architectural-wall-graphic-brick-panel-install.jpg",
    "driveId": "1ff3lvj2CAIPFBXhh0o1PuYtrFMMbC7VR",
    "recommendedModule": "sf-perf-film",
    "recommendedWorkflow": "sw-perf",
    "recommendedPractice": "prac-seam",
    "note": "Shop clip (~26s). Architectural wall graphic panel hang. Register the pattern across panels, glass the field, then seat returns before trimming. Follow the film's TDS for any heat."
  },
  {
    "id": "v-283-kiosk-sprinkle-removal",
    "access": "paid",
    "title": "Kiosk panel: heat and peel vinyl removal",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/kiosk-sprinkle-film-heat-peel-removal.mp4",
    "still": "media/videos/architectural/kiosk-sprinkle-film-heat-peel-removal.jpg",
    "driveId": "1PnjcfUiK76o9CWSRonmFC4cfiSFqyViS",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Warm the film with a torch, peel low and slow panel by panel, and keep the substrate clean. Clear any leftover adhesive and debris before the next install. Follow the film's TDS."
  },
  {
    "id": "v-283-cabinet-printed-removal",
    "access": "paid",
    "title": "Cabinet door: torch and hand-peel printed film removal",
    "category": "Storefront/Architectural",
    "subcategory": "Panels",
    "type": "clip",
    "src": "media/videos/architectural/cabinet-door-printed-film-heat-peel-removal.mp4",
    "still": "media/videos/architectural/cabinet-door-printed-film-heat-peel-removal.jpg",
    "driveId": "1YKd738o7S0knlmB7KmkX7KpPSz4y0ClW",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "",
    "recommendedPractice": "",
    "note": "Keep the torch moving, warm one panel at a time, lift a corner, then pull by hand low and slow so the film comes off in big sheets and the finish underneath stays safe. Reheat if the film cools and starts to tear. Clear leftover adhesive and debris. Follow the film's TDS."
  },
  {
    "id": "v-271-corner-tool",
    "access": "paid",
    "title": "Magenta box — yellow hard-card corner seat",
    "category": "Storefront/Architectural",
    "subcategory": "Corners",
    "type": "clip",
    "src": "media/videos/architectural/corner-tool-seat-yellow-hard-card.mp4",
    "still": "media/videos/architectural/corner-tool-seat-yellow-hard-card.jpg",
    "driveId": "",
    "recommendedModule": "sf-multipane",
    "recommendedWorkflow": "sw-pane",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~37s). Yellow triangular hard card seats glossy magenta film into a deep three-way interior corner of a plywood fixture box. Follow the film TDS for any heat."
  },
  {
    "id": "v-271-gmc-tailgate",
    "access": "paid",
    "title": "Dusty-rose GMC — tailgate emblem bridge",
    "category": "Fleet",
    "subcategory": "Emblems",
    "type": "clip",
    "src": "media/videos/fleet/dusty-rose-tailgate-gmc-emblem-bridge.mp4",
    "still": "media/videos/fleet/dusty-rose-tailgate-gmc-emblem-bridge.jpg",
    "driveId": "",
    "recommendedModule": "fl-alignment",
    "recommendedWorkflow": "fw-brand",
    "recommendedPractice": "prac-recess",
    "note": "Shop clip (~30s). Dusty-rose film over the raised GMC OEM tailgate emblem; heat gun, red tuck tool, and knife work the letter recesses. Follow the film TDS for any heat."
  }
];
window.WRAP911_DATA.panels = [
  {
    "id": "panel-side",
    "name": "Side panel",
    "defaultWidthIn": 192,
    "defaultHeightIn": 96
  },
  {
    "id": "panel-rear",
    "name": "Rear panel",
    "defaultWidthIn": 96,
    "defaultHeightIn": 84
  },
  {
    "id": "panel-door",
    "name": "Door panel",
    "defaultWidthIn": 48,
    "defaultHeightIn": 72
  },
  {
    "id": "panel-glass",
    "name": "Storefront pane",
    "defaultWidthIn": 48,
    "defaultHeightIn": 72
  }
];
window.WRAP911_DATA.defaultJob = {
  "id": "",
  "vehiclePhoto": "",
  "jobType": "van",
  "coverage": "Partial sides + rear",
  "materialBrand": "3M",
  "notes": "",
  "beforePhoto": "",
  "afterPhoto": "",
  "completed": false,
  "workflowDone": {},
  "createdAt": 0,
  "updatedAt": 0
};
})();

/* Drive photo gallery index — coach/media reference; user-facing gallery is photoLessons */
window.WRAP911_DATA.PHOTO_GALLERY = [
  { id: "pg13", title: "Office wallpaper wrap", src: "media/photos/gallery/office-wallpaper-wrap.jpg", category: "Storefront/Architectural", driveId: "1lEK7B3umxyQ6ECe_VxucEQi5TvFPZ5nS", photoLessonId: "pl13" },
  { id: "pg14", title: "Measuring bleed", src: "media/photos/gallery/measuring-bleed2.jpg", category: "Storefront/Architectural", driveId: "1Qgvzs4NX3E_Lc_s5Cy4MXf6jogZZqF__", photoLessonId: "pl14" },
  { id: "pg15", title: "Half-moon relief", src: "media/photos/gallery/demonstration-of-a-half-moon.jpg", category: "Storefront/Architectural", driveId: "1Odq6r2tsLDrDmklDQygebD2F8HRbZLdr", photoLessonId: "pl15" },
  { id: "pg16", title: "Cabinet pic sides", src: "media/photos/gallery/cabinet-pic-sides.jpg", category: "Storefront/Architectural", driveId: "1WM6e7kXSH38rbPkfoxvM0bdw7CIryl1X", photoLessonId: "pl16" },
  { id: "pg17", title: "Cabinet measure", src: "media/photos/gallery/cabinet-measure.jpg", category: "Storefront/Architectural", driveId: "1DjfwyrNCV84nbblO4bcZaiaXLxxSGY_4", photoLessonId: "pl17" },
  { id: "pg18", title: "Front bumper wrap", src: "media/photos/gallery/front-bumper-wrap.jpg", category: "Fleet", driveId: "1LXKPxgPCquWKbYZXlQFBrfL9Kn7Fbryy", photoLessonId: "pl18" },
  { id: "pg19", title: "Pink caddy bumper close-up", src: "media/photos/gallery/pink-caddy-bumper-close-up.jpg", category: "Fleet", driveId: "15_Rj2xH_QllC30ixdFQQcRVUOuQcUKNP", photoLessonId: "pl19" },
  { id: "pg20", title: "Front bumper wrap caddy", src: "media/photos/gallery/front-bumper-wrap-caddy.jpg", category: "Fleet", driveId: "12eOxYGaNrxoGOITdr9j8D5qBuxTqG-iS", photoLessonId: "pl20" },
  { id: "pg21", title: "Trailer spot graphics", src: "media/photos/gallery/trailer-spot-graphics.jpg", category: "Trailer", driveId: "1omAzjz3VPoOSu7rAGxBrry0zofUDUvpK", photoLessonId: "pl21" },
  { id: "pg22", title: "Kiosk box", src: "media/photos/gallery/kiosk-box.jpg", category: "Storefront/Architectural", driveId: "1O7xfBZTJ82bZQlILBQlr_wzxnLkWUisA", photoLessonId: "pl22" }
];


window.WRAP911_DATA.VIDEO_ON_PAGE = {
  "media/videos/prep/grey-overlay-peel-magenta-base-stack.mp4": true,
  "media/videos/prep/translucent-vinyl.mp4": true,
  "media/videos/prep/vinyl-removal.mp4": true,
  "media/videos/van/rear-vehicle-gate-wrap.mp4": true,
  "media/videos/qc/corngraphic.mp4": true,
  "media/videos/fleet/satin-wrap-cherokee.mp4": true,
  "media/videos/prep/cutting-vinyl-4.mp4": true,
  "media/videos/architectural/cabinet-done.mp4": true,
  "media/videos/prep/cutting-vinyl-6.mp4": true,
  "media/videos/architectural/vinyl-cabinet-installed.mp4": true,
  "media/videos/architectural/vinyl-oncabinet8.mp4": true,
  "media/videos/prep/torch-in-vinyl-3.mp4": true,
  "media/videos/prep/vinyl-cutting1.mp4": true,
  "media/videos/prep/stroke-of-the-squeegee.mp4": true,
  "media/videos/trailer/trailer-rivets-and-marker-lights.mp4": true,
  "media/videos/prep/torch-on-vinyl1.mp4": true,
  "media/videos/prep/torch-on-vinyl2.mp4": true,
  "media/videos/prep/vinyl-squeegee-sequence.mp4": true,
  "media/videos/trailer/wrapping-around-trailer-marking-light.mp4": true,
  "media/videos/fleet/pink-wrap-caddy-1.mp4": true,
  "media/videos/fleet/pink-caddy-wrap5.mp4": true,
  "media/videos/prep/dull-blade-cut.mp4": true,
  "media/videos/prep/cutting-vinyl3.mp4": true,
  "media/videos/prep/cutting-vinyl-5.mp4": true,
  "media/videos/fleet/pink-caddy-wrap3.mp4": true,
  "media/videos/fleet/pink-caddy-wrap4.mp4": true,
  "media/videos/architectural/architectural-wall-wrap-squeegee-sequence.mp4": true,
  "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-1.mp4": true,
  "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-2.mp4": true,
  "media/videos/architectural/architectural-wall-vinyl-panel-using-heat-to-remove-fingers.mp4": true,
  "media/videos/architectural/architectural-wall-wrap.mp4": true,
};
