import { room } from './room.js';

export default [
  ['Treadmills', [
    {
      slug: 'rehab-treadmill', name: 'Rehab treadmill', kind: 'Treadmill with long handrails', brand: 'Dyaco',
      line: 'Handrails the whole length of the belt.',
      text: 'Made for people learning to walk again. The rails run along both sides, so there is always something to hold, and a safety cord stops the belt.',
      good: ['Full-length handrails on both sides', 'Red stop button and safety cord', 'Something to hold at every step'],
      spec: [['Handrails', 'Full length, both sides'], ['Safety', 'Stop button and pull cord']],
      use: ['Orthopaedic rehab', 'Neuro rehab', 'Cardiac rehab'],
      at: 'whole',
      img: ['A Dyaco treadmill with long handrails on both sides']
    },
    {
      slug: 'spirit-treadmill', name: 'Spirit treadmill', kind: 'Clinic and gym treadmill', brand: 'Spirit',
      line: 'Warm-ups, walking and running in one place.',
      text: 'A treadmill for warm-ups, walking practice and fitness. The handles and controls sit within easy reach.',
      good: ['Handles at the front and sides', 'Controls within easy reach', 'Suits walking practice and running'],
      spec: [['Type', 'Motorised treadmill'], ['Handles', 'Front and side']],
      use: ['Physiotherapy clinics', 'Gyms', 'Hospitals'],
      at: 'whole',
      img: ['A silver Spirit treadmill']
    },
    {
      slug: 'impulse-treadmill', name: 'Impulse treadmill', kind: 'Gym treadmill', brand: 'Impulse',
      line: 'For later-stage walking and running.',
      text: 'A solid treadmill for people who are walking well and want to build up. Useful for later-stage rehab and general fitness.',
      good: ['Solid frame', 'Simple controls', 'Suits rehab and gym use'],
      spec: [['Type', 'Motorised treadmill'], ['Suited to', 'Later-stage rehab and fitness']],
      use: ['Gyms', 'Sports training', 'Rehab centres'],
      at: 'whole',
      img: ['A black Impulse treadmill with a wide belt']
    },
    {
      slug: 'compact-treadmill', name: 'Compact treadmill', kind: 'Treadmill for smaller spaces',
      line: 'For smaller rooms and home programmes.',
      text: 'A lighter treadmill for clinics with less space, or for people carrying on their walking programme at home.',
      good: ['Takes up less room', 'Cushioned deck', 'Clear console with speed keys'],
      spec: [['Type', 'Motorised treadmill'], ['Suited to', 'Small clinics and home']],
      use: ['Small clinics', 'Home use'],
      at: 'whole',
      img: ['A compact black treadmill with a cushioned deck']
    }
  ]],
  ['Steppers, bikes and elliptical', [
    {
      slug: 'recumbent-stepper', name: 'Recumbent stepper', kind: 'Seated stepper',
      line: 'Arms and legs work together, sitting down.',
      text: 'The person sits in a supportive chair and pushes with the legs while the arms move the handles. It trains the heart and all four limbs with little load on the joints.',
      good: ['Full back support', 'Arms and legs share the work in one movement', 'Smooth, low-impact movement'],
      spec: [['Position', 'Seated, with back support'], ['Trains', 'Arms and legs together']],
      use: ['Cardiac rehab', 'Neuro rehab', 'Senior care'],
      at: 'whole',
      img: ['A seated stepper with moving handles and foot plates']
    },
    {
      slug: 'recumbent-bike', name: 'Recumbent bike', kind: 'Exercise bike with a back rest',
      line: 'Pedal with your back supported.',
      text: 'A wide seat and mesh back rest take the strain off the lower back. The low frame is easy to step through.',
      good: ['Supported back and wide seat', 'Low step-through frame', 'Handles at the seat and at the front'],
      spec: [['Model shown', 'LR660'], ['Seat', 'Mesh back rest']],
      use: ['Rehab centres', 'Senior care', 'Gyms'],
      at: 'cycle',
      img: ['A recumbent bike with a mesh back rest']
    },
    {
      slug: 'upright-bike', name: 'Upright bike', kind: 'Exercise bike',
      line: 'Simple, steady pedalling.',
      text: 'An upright exercise bike for warm-ups, knee movement and general fitness. Two models are shown.',
      good: ['Seat height adjusts', 'Handles at more than one position', 'Small footprint'],
      spec: [['Seat', 'Adjustable'], ['Models shown', 'Black frame and white frame']],
      use: ['Physiotherapy clinics', 'Gyms', 'Hospitals'],
      at: 'cycle',
      img: ['A black upright exercise bike', 'A white upright exercise bike with a wide display']
    },
    {
      slug: 'indoor-cycle', name: 'Indoor cycle', kind: 'Spin bike',
      line: 'For stronger legs and harder sessions.',
      text: 'A studio bike with a heavy front wheel for later-stage training and fitness. Seat and handlebar move to fit each rider.',
      good: ['Heavy wheel gives a road-like feel', 'Seat and handlebar both adjust', 'Wheels at the front for moving it'],
      spec: [['Wheel', 'Weighted, at the front'], ['Adjusts', 'Seat and handlebar']],
      use: ['Gyms', 'Sports training'],
      at: 'cycle',
      img: ['A black and green indoor cycle']
    },
    {
      slug: 'elliptical', name: 'Elliptical trainer', kind: 'Cross trainer', brand: 'Spirit',
      line: 'A running motion without the landing.',
      text: 'The feet stay on the pedals the whole time, so the legs and heart work hard without the jolt of running. Moving handles bring in the arms.',
      good: ['Low impact on knees and hips', 'Trains arms and legs together', 'Fixed and moving handles'],
      spec: [['Handles', 'Fixed and moving'], ['Pedals', 'Large, with raised sides']],
      use: ['Gyms', 'Sports training', 'Rehab centres'],
      at: 'whole',
      img: ['A Spirit elliptical trainer with moving handles']
    }
  ]],
  ['Strength', [
    {
      slug: 'hydraulic-strength', name: 'Hydraulic strength line', kind: 'Nine-machine circuit',
      line: 'Nine machines with no weight stacks to drop.',
      text: 'Hydraulic cylinders push back as hard as the person pushes, in both directions. There are no weights to lift or drop, which many older adults and people returning to exercise find easier.',
      good: ['Resistance follows the person’s own effort', 'Most machines train two opposite muscle groups', 'No weight stacks', 'Works as a circuit for a group'],
      spec: [['RL8101', 'Chest press and row'], ['RL8102', 'Overhead press and pulldown'], ['RL8103', 'Biceps curl and triceps extension'], ['RL8104', 'Pec fly and rear deltoid'], ['RL8105', 'Leg extension and leg curl'], ['RL8106', 'Stretch machine'], ['RL8107', 'Ab crunch and back extension'], ['RL8108', 'Hip abduction and adduction'], ['RL8110', 'Leg press']],
      use: ['Senior fitness', 'Rehab centres', 'Gyms'],
      at: 'whole',
      img: ['The hydraulic machines lined up in a row', 'A sample floor plan for the hydraulic circuit on a one-metre grid']
    },
    {
      slug: 'multigym-5-station', name: 'Five-station multigym', kind: 'Multi-user strength machine',
      line: 'Four people training on one machine.',
      text: 'Weight stacks on a round frame let four people train at once. It covers the chest, back, legs, arms and hips without filling the room.',
      good: ['Four people at the same time', 'Covers the whole body', 'Round shape saves floor space'],
      spec: [['Model', 'WNQ-518BK'], ['Exercises', 'Leg press, kick, chest, high pull, low pull, side pull, rowing, abdomen'], ['Weight stacks', '4, with 64 plates in all'], ['Size', '2,770 × 2,720 × 2,065 mm'], ['Shipping weight', '702 kg']],
      use: ['Gyms', 'Rehab centres', 'Sports training'],
      at: 'whole',
      img: ['A five-station multigym with a leg press and pull bars']
    },
    {
      slug: 'power-wheel-station', name: 'Power wheel station', kind: 'Wheel and crank training',
      line: 'Turn, press and pedal, for arms and legs.',
      text: 'A frame with several wheels and cranks at different heights. Each trains a different movement: turning the wrist, circling the shoulder, or pedalling with hands or feet.',
      good: ['Two people can train at once', 'Wheels slide to the right height', 'A choice of wheels, grips and pedals', 'Wall, table and floor units available'],
      spec: [['Units', 'Main frame, wall wheels, tabletop wheel, incline unit, double pedal unit'], ['Height', 'Adjusts on the rail']],
      use: ['Rehab centres', 'Occupational therapy rooms', 'Physiotherapy clinics'],
      at: 'hand',
      img: [room('Two men training on either side of the power wheel frame'), 'The incline unit with foot and hand grips', 'The tabletop wheel with a hand grip', 'A wall wheel with a dial grip', 'A wall wheel with a long red arm', 'The double pedal unit on its rail']
    }
  ]],
  ['Therapy stations', [
    {
      slug: 'theraband-station', name: 'TheraBand Rehab and Wellness Station', kind: 'Resistance band station', brand: 'TheraBand',
      line: 'A full programme in one small corner.',
      text: 'Bands, balls and balance pads around one wall rail. The anchor points slide up, down and across, so one person can train strength, balance and core without changing rooms.',
      good: ['Trains in three directions', 'One-hand lock for quick changes', 'Marked positions make progress easy to record', 'Exercise posters on the wall as a guide'],
      spec: [['Wall mount', 'Slide tracks with position marks and one-hand lock'], ['Base', 'Portable, 6 connection points'], ['Tubing', '4 levels, in 12, 18 and 24 inch, two of each'], ['Balance', 'Blue and green stability trainers'], ['Balls', '3 exercise balls'], ['Accessories', 'Waist belt, head strap, exercise bar, assist straps, extremity straps, handles'], ['Guides', '4 wall posters and printed programmes']],
      use: ['Physiotherapy clinics', 'Occupational therapy rooms', 'Gyms', 'Fitness studios'],
      at: 'whole',
      img: [room('A TheraBand station with bands, posters and a blue exercise ball')]
    },
    {
      slug: 'suspension-therapy', name: 'Suspension therapy unit', kind: 'Sling frame with couch',
      line: 'Slings hold the limb, so it can move freely.',
      text: 'The arm or leg hangs in a sling from an overhead mesh. With its weight carried, even a weak muscle can practise a full movement.',
      good: ['Takes away the weight of the limb', 'Mesh lets slings hang from any point', 'Couch and frame in one'],
      spec: [['Frame', 'Overhead and side mesh'], ['Couch', 'Padded, full length'], ['Includes', 'Slings, ropes, straps and hooks']],
      use: ['Physiotherapy clinics', 'Hospitals', 'Rehab centres'],
      at: 'whole',
      img: ['A suspension frame with slings over a blue padded couch']
    },
    {
      slug: 'exerciser-chair', name: 'Multiple exerciser chair', kind: 'Seated exercise station',
      line: 'Several exercises from one chair.',
      text: 'Overhead pulleys for the shoulders and a padded leg arm for the knees, all around a single seat. The person stays seated and changes exercise, not place.',
      good: ['Shoulder and knee exercises from one seat', 'Pulleys with handles', 'Padded seat and back'],
      spec: [['Upper body', 'Overhead pulleys'], ['Lower body', 'Padded leg arm']],
      use: ['Physiotherapy clinics', 'Hospitals'],
      at: 'whole',
      img: ['A blue exercise chair with overhead pulleys and a leg arm']
    },
    {
      slug: 'quadriceps-table', name: 'Quadriceps table', kind: 'Knee strengthening',
      line: 'For the muscle that straightens the knee.',
      text: 'The person sits with the shin behind a padded bar and lifts against weight plates, one leg or both.',
      good: ['Trains one knee or both', 'Padded seat and back rest', 'Weight added a plate at a time'],
      spec: [['Leg arms', 'Two, padded'], ['Resistance', 'Weight plates'], ['Side rails', 'To hold while lifting']],
      use: ['Physiotherapy clinics', 'Orthopaedic rehab', 'Hospitals'],
      img: ['A blue quadriceps table with weight plates and padded leg bars']
    },
    {
      slug: 'hand-exerciser', name: 'Nirmal hand exerciser', kind: 'Hand and wrist table',
      line: 'Finger, wrist and forearm work at one table.',
      text: 'A table fitted with finger pulleys, a wrist roller and forearm supports. Small weights hang below, so each finger can be trained on its own.',
      good: ['Trains fingers one at a time', 'Wrist and forearm stations included', 'Weights change in small steps'],
      spec: [['Stations', 'Finger pulleys, wrist and forearm units'], ['Resistance', 'Hanging weights']],
      use: ['Hand therapy', 'Occupational therapy rooms', 'Hospitals'],
      at: 'hand',
      img: ['A hand exercise table with finger pulleys and hanging weights']
    }
  ]],
  ['Gym basics', [
    {
      slug: 'parallel-bars', name: 'Parallel bars with balance glider', kind: 'Walking practice',
      line: 'Two steady rails for the first steps.',
      text: 'Handrails on both sides of a textured walkway. The balance glider clips on top, so a person can rest their forearms and slide along as they walk.',
      good: ['Rails adjust in height', 'Ramped ends make it easy to step on', 'Balance glider supports the forearms'],
      spec: [['Rails', 'Adjustable height'], ['Walkway', 'Textured, with ramped ends'], ['Add-on', 'Balance glider with forearm rests']],
      use: ['Rehab centres', 'Hospitals', 'Physiotherapy clinics'],
      at: 'foot',
      img: ['Parallel bars over a green textured walkway', room('The balance glider with two padded forearm rests')]
    },
    {
      slug: 'staircase', name: 'Exercise staircase', kind: 'Step training',
      line: 'Up one side, down the other.',
      text: 'Steps of two heights with handrails on both sides. The person can start on the lower steps and move to the taller ones.',
      good: ['Two step heights', 'Handrails all the way', 'Covered steps for better grip'],
      spec: [['Steps', 'Two heights, meeting at a platform'], ['Handrails', 'Both sides, adjustable']],
      use: ['Rehab centres', 'Hospitals', 'Physiotherapy clinics'],
      at: 'foot',
      img: ['An exercise staircase with handrails and blue steps on both sides']
    },
    {
      slug: 'wall-ladder', name: 'Wall ladder', kind: 'Wall bars',
      line: 'Reach, hang, stretch and climb.',
      text: 'Wooden bars fixed to the wall. Useful for shoulder reach, posture, stretching and balance, at any height.',
      good: ['Many exercises from one frame', 'Solid wood', 'Takes almost no floor space'],
      spec: [['Material', 'Wood'], ['Fixing', 'Wall mounted']],
      use: ['Physiotherapy clinics', 'Gyms', 'Hospitals'],
      at: 'spine',
      img: ['A wooden wall ladder with evenly spaced bars']
    },
    {
      slug: 'finger-ladder', name: 'Finger ladder', kind: 'Shoulder reach',
      line: 'Walk the fingers up, one notch at a time.',
      text: 'A notched wooden strip fixed to the wall. The fingers climb from notch to notch, so the shoulder lifts a little higher each time.',
      good: ['Progress is easy to see and count', 'Uses very little space', 'No setting up'],
      spec: [['Material', 'Wood'], ['Fixing', 'Wall mounted']],
      use: ['Physiotherapy clinics', 'Hospitals', 'Home use'],
      at: 'hand',
      img: ['A narrow wooden finger ladder with notches']
    },
    {
      slug: 'posture-mirror', name: 'Posture mirror', kind: 'Full-length mirror on wheels',
      line: 'See the movement as you make it.',
      text: 'A tall mirror on a wheeled stand. Seeing the whole body helps people correct how they stand, sit and walk.',
      good: ['Shows the whole body', 'Rolls to where it is needed', 'Useful beside parallel bars and stairs'],
      spec: [['Stand', 'On castors'], ['Size', 'Full length']],
      use: ['Physiotherapy clinics', 'Rehab centres', 'Gyms'],
      at: 'whole',
      img: ['A tall posture mirror on a wheeled stand']
    }
  ]]
];
