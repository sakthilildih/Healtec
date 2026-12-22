import { room } from './room.js';

const watch = 'Children should always be watched while using this equipment.';

export default [
  ['Interactive light training', [
    {
      slug: 'flashfit', wide: true, name: 'Flashfit', kind: 'Light-based activity system',
      line: 'Walls, floors and pods that light up to be touched, kicked or jumped on.',
      text: 'Flashfit turns a room into a game. Lights show where to hit, step, jump or reach, and each unit trains something different. HealTec plans the layout around the size of your room.',
      good: ['Nine units to combine', 'Trains attention, balance, strength and quick reactions', 'Layouts for large and small rooms', 'Children move more because it feels like play'],
      spec: [['iWall', 'Side vision, spatial memory, eye and hand together'], ['iKick', 'Whole-body strength, stamina, aim'], ['iFloor', 'Eye and leg together, decisions, movement skills'], ['iPunch', 'Endurance, timing, upper-body strength'], ['iJump', 'Explosive strength, depth perception'], ['iBall', 'Lower-body strength, visual tracking, side-to-side stability'], ['Pods', 'Reaction time, speed, fast eye movement'], ['iCore', 'Core strength, posture'], ['iTrack', 'Speed, agility, joint flexibility']],
      use: ['Special schools', 'Children’s therapy centres', 'Sports training'],
      note: watch, at: 'whole',
      img: [room('A Flashfit room with lit walls, floor panels and jump blocks'), 'A Flashfit layout for a large room', 'A Flashfit layout for a smaller room']
    }
  ]],
  ['Hand and activity boards', [
    {
      slug: 'activity-workstation', name: 'Multi-activity workstation', kind: 'Hand skills cabinet',
      line: 'A whole table of hand tasks, folded into one cabinet.',
      text: 'The doors open and the wings fold out to show latches, pegs, bead tracks, sliding blocks and boards. The therapist picks the task that suits each person.',
      good: ['Many hand and finger tasks in one place', 'Folds away when not in use', 'Shelves inside keep every piece together', 'Everyday actions such as opening latches'],
      spec: [['Includes', 'Latch board, bead tracks, peg boards, blocks and shelves'], ['Build', 'Wooden cabinet with fold-out wings']],
      use: ['Occupational therapy rooms', 'Rehab centres', 'Special schools'],
      img: ['The multi-activity workstation open, with boards and hand tasks on show']
    },
    {
      slug: 're-education-board', name: 'Re-education board', kind: 'Exercise board',
      line: 'A smooth, padded surface for guided arm and leg movement.',
      text: 'The arm or leg rests on the board so the person can slide it without fighting gravity. The board tilts, so the same movement can be made a little easier or harder.',
      good: ['Takes the weight of the arm or leg', 'Tilts to change the effort', 'Folding steel frame'],
      spec: [['Top', 'Smooth board, adjustable tilt'], ['Frame', 'Steel, on castors']],
      use: ['Occupational therapy rooms', 'Physiotherapy clinics'],
      at: 'thigh',
      img: ['A re-education board with a green top on a steel frame']
    },
    {
      slug: 'depth-perception-board', name: 'Depth perception board', kind: 'Eye and hand coordination',
      line: 'Judge the distance, then reach.',
      text: 'Rows of steel rods stand at different distances from the person. Reaching for the right one, without touching the others, trains judging distance and a steady hand.',
      good: ['Trains judging distance', 'Practises a steady, accurate reach', 'Easy to make harder by choosing deeper rows'],
      spec: [['Board', 'Wood with steel rods'], ['Front', 'Clear guard']],
      use: ['Occupational therapy rooms', 'Special schools'],
      img: ['A wooden depth perception board with rows of steel rods']
    },
    {
      slug: 'puzzle-set', name: 'Puzzle set', kind: 'Puzzles in a storage rack',
      line: 'A rack of wooden puzzles, from easy to harder.',
      text: 'Picture puzzles that slide into a wooden rack. Useful for shape matching, finger grip and patience, and simple to keep tidy between sessions.',
      good: ['Trains grip and finger control', 'Builds attention and problem solving', 'Rack keeps every tray in its place'],
      spec: [['Contents', 'Wooden puzzle trays'], ['Storage', 'Wooden rack']],
      use: ['Special schools', 'Children’s therapy centres'],
      img: ['A wooden rack filled with picture puzzle trays']
    },
    {
      slug: 'abacus-set', name: 'Abacus set', kind: 'Counting and finger control',
      line: 'Slide, count and sort by colour.',
      text: 'Two kinds of bead frame: straight rows for sliding, and curved wires for moving beads over the top. Both train finger control while the child counts.',
      good: ['Trains finger control and eye movement', 'Counting and colour sorting in one toy', 'Sturdy wooden base'],
      spec: [['Types', 'Row abacus and arch abacus'], ['Beads', 'Coloured, numbered on the arch model']],
      use: ['Special schools', 'Children’s therapy centres'],
      img: ['A row abacus with coloured beads', 'An arch abacus numbered from one to ten']
    }
  ]],
  ['Swings and balance', [
    {
      slug: 'vestibular-swings', name: 'Vestibular swings', kind: 'Swings for sensory therapy',
      line: 'Five swings, each with its own kind of movement.',
      text: 'Swinging helps a child learn to sense balance and position. The range covers a wrap net, a bolster, a platform, a disc and a full-support seat.',
      good: ['Five swing types for different needs', 'Full-support seat for children who need holding', 'Free-standing frame, as shown', 'Calm or lively movement, as the therapist chooses'],
      spec: [['Swings', 'Net, bolster, platform, disc, full-support seat'], ['Frame', 'Free-standing']],
      use: ['Children’s therapy centres', 'Special schools'],
      note: watch, at: 'whole',
      img: ['A child in a net swing on a free-standing frame with a therapist', 'A girl riding a bolster swing', 'A boy sitting on a platform swing', 'A child holding a disc swing', room('A child strapped into a full-support swing seat')]
    },
    {
      slug: 'balance-beam', name: 'Balance beam', kind: 'Beams on stepping blocks',
      line: 'Walk the path, at a height you choose.',
      text: 'Narrow beams join between stacking blocks to make a path. Lay it straight or in a loop, low to begin with, then higher.',
      good: ['Path changes shape in minutes', 'Height grows with the child', 'Trains balance and planning'],
      spec: [['Parts', 'Beams and stacking blocks'], ['Layout', 'Straight, angled or a loop']],
      use: ['Children’s therapy centres', 'Special schools', 'Play areas'],
      note: watch, at: 'foot',
      img: ['Two children walking along a loop of balance beams']
    },
    {
      slug: 'stepping-stones', name: 'Stepping stones', kind: 'Textured balance domes',
      line: 'Soft domes with a bumpy surface.',
      text: 'Six air-filled domes to step on, stand on or sit on. The bumps give the feet something to feel, and the air makes the body work to stay steady.',
      good: ['Trains balance and ankle control', 'Bumpy surface wakes up the feet', 'Air level changes the challenge', 'Pump included'],
      spec: [['Set', '6 domes with a hand pump'], ['Surface', 'Raised bumps']],
      use: ['Children’s therapy centres', 'Physiotherapy clinics', 'Home use'],
      at: 'foot',
      img: ['Six coloured stepping domes with a hand pump']
    },
    {
      slug: 'river-stones', name: 'Rainbow river stones', kind: 'Soft stepping blocks',
      line: 'Six soft steps, each a little taller.',
      text: 'Round padded blocks that rise from low to high. Spread them out as an obstacle path or line them up as gentle steps.',
      good: ['Soft all over', 'Six heights in one set', 'Light enough to rearrange between children'],
      spec: [['Set', '6 round blocks'], ['Surface', 'Padded']],
      use: ['Children’s therapy centres', 'Special schools'],
      note: watch, at: 'foot',
      img: ['Six round padded blocks in rainbow colours, from low to high']
    },
    {
      slug: 'trampoline', name: 'Trampoline', kind: 'Small therapy trampoline',
      line: 'A small bounce for big balance practice.',
      text: 'A low, round trampoline with a padded edge. Bouncing trains leg strength and balance, and many children find it settling before table work.',
      good: ['Low to the ground', 'Padded edge covers the springs', 'Trains legs, balance and rhythm'],
      spec: [['Shape', 'Round'], ['Edge', 'Padded cover']],
      use: ['Children’s therapy centres', 'Special schools', 'Home use'],
      note: watch, at: 'thigh',
      img: ['A small round trampoline with a blue padded edge']
    },
    {
      slug: 'see-saw', name: 'See-saw', kind: 'Rocker for two',
      line: 'Two children, one gentle rock.',
      text: 'A low curved see-saw with a seat at each end. Children learn to balance, hold on and take turns.',
      good: ['Low, rounded shape', 'Teaches balance and taking turns', 'A handle and a seat for each child'],
      spec: [['Seats', '2'], ['Build', 'One-piece moulded']],
      use: ['Special schools', 'Play areas'],
      note: watch, at: 'whole',
      img: ['A yellow see-saw shaped like two birds']
    }
  ]],
  ['Soft play and climbing', [
    {
      slug: 'ball-pool', name: 'Ball pool', kind: 'Sensory ball bath',
      line: 'Hundreds of soft balls, felt from every side.',
      text: 'A padded pool filled with light plastic balls. The gentle pressure all over the body helps children feel where they are, and reaching for balls trains the arms.',
      good: ['Gentle pressure all around the body', 'Padded walls and floor', 'Good for reaching, sorting and play with others'],
      spec: [['Walls', 'Padded'], ['Filled with', 'Coloured plastic balls']],
      use: ['Children’s therapy centres', 'Special schools'],
      note: watch, at: 'whole',
      img: ['Two children playing in a red padded ball pool']
    },
    {
      slug: 'accu-climber', name: 'Accu climber', kind: 'Soft climbing set',
      line: 'Steps, a slope and an arch around a ball pit.',
      text: 'Large foam shapes join to make a small climbing course. Children climb, crawl, slide and land in balls, using their whole body to plan each move.',
      good: ['Climbing, crawling and sliding in one set', 'Soft foam blocks', 'Shapes can be placed in different ways'],
      spec: [['Parts', 'Steps, slope, arch, platform and ball pit'], ['Material', 'Covered foam']],
      use: ['Children’s therapy centres', 'Special schools', 'Play areas'],
      note: watch, at: 'whole',
      img: ['Two children on a soft climbing set with a ball pit']
    },
    {
      slug: 'fun-gym', name: 'Fun gym', kind: 'Wooden climbing frame',
      line: 'A climbing frame with a ladder, a ramp and a wall.',
      text: 'Wooden wall bars, a ramp and a climbing wall joined in one frame. It trains strength, grip and planning, one hold at a time.',
      good: ['Wall bars, ramp and climbing wall together', 'Trains grip, arms and legs', 'Several ways up, from easy to hard'],
      spec: [['Parts', 'Wall bars, sloping ramp, climbing wall'], ['Material', 'Wood']],
      use: ['Children’s therapy centres', 'Special schools'],
      note: watch, at: 'whole',
      img: [room('A wooden climbing frame with a ramp and a climbing wall over mats')]
    },
    {
      slug: 'elephant-slide', name: 'Elephant slide', kind: 'Slide with a basketball hoop',
      line: 'Climb, slide, then score.',
      text: 'A small indoor slide in the shape of an elephant, with a basketball hoop at the side. Children practise steps, balance and throwing.',
      good: ['Steps, slide and hoop in one', 'Rounded edges', 'Fits indoors'],
      spec: [['Parts', 'Steps, slide, hoop and ball'], ['Material', 'Moulded plastic']],
      use: ['Children’s therapy centres', 'Special schools', 'Play areas'],
      note: watch, at: 'whole',
      img: ['A blue elephant slide with a red chute and a basketball hoop']
    },
    {
      slug: 'inclined-mat', name: 'Inclined mat', kind: 'Folding wedge mat',
      line: 'A soft slope for rolling and crawling.',
      text: 'A firm wedge that lets a child roll downhill or crawl up. It folds in half and has handles for carrying.',
      good: ['Slope makes rolling easier to learn', 'Folds in half', 'Carry handles'],
      spec: [['Shape', 'Two-part folding wedge'], ['Handles', 'On the sides']],
      use: ['Children’s therapy centres', 'Physiotherapy clinics'],
      at: 'whole',
      img: ['A blue and green folding wedge mat']
    },
    {
      slug: 'therapy-mat', name: 'Therapy mat', kind: 'Exercise mattress',
      line: 'A firm, padded place to begin.',
      text: 'A thick floor mat for rolling, sitting, stretching and strengthening. Most sessions on the floor start here.',
      good: ['Firm enough for exercise, soft enough to lie on', 'Useful for children and adults', 'Pairs with balls, wedges and bolsters'],
      spec: [['Type', 'Padded floor mat'], ['Sizes', 'Ask HealTec']],
      use: ['Physiotherapy clinics', 'Children’s therapy centres', 'Home use'],
      at: 'whole',
      img: ['A blue padded therapy mat']
    },
    {
      slug: 'scooter-board', name: 'Scooter board', kind: 'Padded board on wheels',
      line: 'Lie down, push off, and steer with the arms.',
      text: 'The child lies or sits on a padded board and moves across the floor using hands or feet. It trains the neck, back, shoulders and arms.',
      good: ['Trains the back and shoulders through play', 'Padded top', 'Free-turning wheels'],
      spec: [['Top', 'Long padded board'], ['Wheels', 'Swivel castors']],
      use: ['Children’s therapy centres', 'Special schools'],
      note: watch, at: 'spine',
      img: ['A long blue padded scooter board on castors']
    }
  ]],
  ['Balls', [
    {
      slug: 'therapy-balls', name: 'Therapy balls', kind: 'Exercise balls',
      line: 'Sit, roll or balance, for any age.',
      text: 'Large air-filled balls in several sizes. Sitting on one makes the trunk work to stay upright, and lying over one supports stretching.',
      good: ['Trains balance and the trunk', 'Several sizes and colours', 'Useful for children and adults'],
      spec: [['Sizes', 'Several, each its own colour'], ['Filled with', 'Air']],
      use: ['Physiotherapy clinics', 'Children’s therapy centres', 'Gyms', 'Home use'],
      at: 'spine',
      img: ['Six therapy balls in different sizes and colours']
    },
    {
      slug: 'peanut-balls', name: 'Peanut balls', kind: 'Two-part exercise balls',
      line: 'Rolls two ways, not every way.',
      text: 'The narrow middle keeps the ball from rolling sideways, so it feels steadier than a round one. A child can straddle it, or an adult can lie across it.',
      good: ['Steadier than a round ball', 'Good for early sitting balance', 'Several sizes'],
      spec: [['Shape', 'Peanut'], ['Sizes', 'Several, each its own colour'], ['Filled with', 'Air']],
      use: ['Physiotherapy clinics', 'Children’s therapy centres', 'Home use'],
      at: 'spine',
      img: [room('Four peanut-shaped exercise balls')]
    },
    {
      slug: 'hop-balls', name: 'Hop balls', kind: 'Bouncing balls with a handle',
      line: 'Hold on and bounce.',
      text: 'A strong ball with a moulded handle. The child sits, holds on and hops, which trains the legs, balance and rhythm.',
      good: ['Moulded handle to hold', 'Trains legs and balance', 'Easy to deflate and store'],
      spec: [['Handle', 'Moulded'], ['Filled with', 'Air']],
      use: ['Children’s therapy centres', 'Special schools', 'Home use'],
      note: watch, at: 'thigh',
      img: ['Three hop balls with handles in black, pink and purple']
    }
  ]],
  ['Sitting, standing and walking', [
    {
      slug: 'cp-corner-chair', name: 'CP corner chair', kind: 'Supported sitting',
      line: 'A corner back that keeps the shoulders forward.',
      text: 'The angled back and chest harness help a child sit upright with both hands in front, ready to use the tray.',
      good: ['Supports the shoulders and trunk', 'Tray for play or eating', 'Harness holds the child gently in place'],
      spec: [['Back', 'Padded corner shape'], ['Includes', 'Tray and chest harness']],
      use: ['Children’s therapy centres', 'Special schools', 'Home use'],
      note: watch, at: 'spine',
      img: ['A corner chair with a harness and a wooden tray']
    },
    {
      slug: 'standing-frame', name: 'Standing frame', kind: 'Supported standing for children',
      line: 'Standing, with both hands free to play.',
      text: 'Pads at the chest, hips and knees hold a child upright at a tray. Standing puts weight through the legs while the child plays or joins in at the table.',
      good: ['Support at chest, hips and knees', 'Tray at a useful height', 'Wheels, so the child can be near others'],
      spec: [['Support', 'Head, trunk, hips, knees and feet'], ['Includes', 'Tray'], ['Base', 'Castors']],
      use: ['Children’s therapy centres', 'Special schools', 'Home use'],
      note: watch, at: 'whole',
      img: ['A young child smiling in a standing frame with a tray']
    },
    {
      slug: 'accu-walker', name: 'Accu walker', kind: 'Walker with forearm support',
      line: 'Lean on the forearms and walk.',
      text: 'A tall walker with a padded top. The person rests their forearms on it and holds two upright grips, which takes some weight off the legs.',
      good: ['Padded forearm support', 'Two upright hand grips', 'Height adjusts', 'Four castors'],
      spec: [['Top', 'Padded, with two grips'], ['Height', 'Adjustable'], ['Base', 'Four castors']],
      use: ['Rehab centres', 'Hospitals', 'Children’s therapy centres'],
      at: 'thigh',
      img: ['A walker with a padded forearm top and four castors']
    },
    {
      slug: 'kids-parallel-bars', name: 'Children’s parallel bars', kind: 'Walking practice',
      line: 'Two rails at just the right height.',
      text: 'Low handrails on both sides of a marked walkway. The child holds on, follows the pattern on the floor and builds confidence with each length.',
      good: ['Rails set for a child’s height', 'Floor marks guide each step', 'Open at both ends'],
      spec: [['Rails', 'Two, child height'], ['Walkway', 'Marked']],
      use: ['Children’s therapy centres', 'Special schools', 'Hospitals'],
      note: watch, at: 'foot',
      img: ['A young girl walking between low parallel bars']
    }
  ]]
];
