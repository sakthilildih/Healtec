import { room } from './room.js';

export default [
  ['Spine and posture', [
    {
      slug: 'mobee-spine', name: 'Mobee Spine', kind: 'Spine movement sensor',
      line: 'Measures how the spine bends, with no X-ray.',
      text: 'The clinician rolls a small wireless sensor down the back. The software draws the shape of the spine and shows how far each part moves.',
      good: ['Wireless and hand-held', 'Shows each region of the spine', 'Compares today with the last visit', 'Suggests exercises from the result'],
      spec: [['Measures', 'Shape and movement in several directions'], ['View', '3D spine on screen'], ['Protocols', 'Standard, or your own'], ['Reports', 'Structured reports and progress history']],
      use: ['Orthopaedic clinics', 'Physiotherapy clinics', 'Sports medicine'],
      at: 'spine',
      img: ['The hand-held Mobee Spine sensor', room('A clinician guiding the Mobee sensor along a man’s back'), room('Two people looking at Mobee Spine results on a laptop')]
    },
    {
      slug: 'vital-pt', name: 'VITAL.PT', kind: 'Posture, balance and foot check', brand: 'Kan Innovations',
      line: 'Posture in 20 seconds. Balance in 40.',
      text: 'The person stands on a slim plate while the software reads posture, balance and foot type. Games on the same plate then turn the result into practice.',
      good: ['Three checks from one plate', 'Results straight away', 'Includes ReGo games for balance practice', 'Easy to carry'],
      spec: [['Posture', '20 seconds'], ['Balance', '40 seconds'], ['Feet', 'Foot type, with insole advice'], ['Training', 'ReGo games'], ['Reports', 'Instant']],
      use: ['Physiotherapy clinics', 'Sports medicine', 'Health checks'],
      at: 'foot',
      img: ['The VITAL.PT plate beside a laptop', room('A person standing on VITAL.PT with posture lines drawn over the photo'), 'A person balancing on the plate while watching a target on screen']
    },
    {
      slug: 'diers-4d-motion-lab', name: 'DIERS 4D motion Lab', kind: 'Spine and gait analysis', brand: 'DIERS',
      line: 'Watches the spine move while the person walks.',
      text: 'A camera captures the surface of the back 60 times a second. The software shows how the spine and pelvis move through each step, without touching the skin and without radiation.',
      good: ['No radiation and no contact', 'Shows the spine in motion, not only standing', 'Adds foot pressure and leg-axis video', 'Makes follow-up visits easy to compare'],
      spec: [['Camera', '60 images a second'], ['Treadmill', 'With built-in pressure plate'], ['Video', 'Leg-axis measurement'], ['Radiation', 'None']],
      use: ['Orthopaedic centres', 'Sports medicine', 'Research'],
      at: 'spine',
      img: [room('A person walking on the DIERS treadmill in front of its camera'), room('A DIERS view of the spine, pelvis and legs')]
    }
  ]],
  ['Body composition', [
    {
      slug: 'inbody-270', name: 'InBody 270', kind: 'Body composition analyser', brand: 'InBody',
      line: 'Fat, muscle and water in 15 seconds.',
      text: 'The person stands on the base and holds two handles. A small current that cannot be felt measures each arm, each leg and the trunk separately. The result prints on one page.',
      good: ['Quick and simple', 'Measures each part of the body on its own', 'Does not guess from age or sex', 'Clear printed result sheet'],
      spec: [['Test time', '15 seconds'], ['Method', 'Direct segmental multi-frequency BIA'], ['Shows', 'Fat, muscle and body water'], ['Report', 'Full-page result sheet']],
      use: ['Health checks', 'Gyms', 'Hospitals', 'Nutrition clinics'],
      note: 'Not for people with a pacemaker or other implanted electronics.', at: 'whole',
      img: ['The InBody 270 analyser with its hand electrodes', 'A sample InBody result sheet']
    }
  ]],
  ['Strength', [
    {
      slug: 'fitmust', name: 'Fitmust', kind: 'Hand-held strength tester', brand: 'Ashva',
      line: 'Puts a number on “push against my hand”.',
      text: 'A small sensor sits between the therapist’s hand and the person’s arm or leg. A phone app shows the force, draws the graph and keeps the record.',
      good: ['Tests 16 muscle groups', 'Graphs and reports in seconds', 'Fits in a small case', 'Clear for the patient as well as the therapist'],
      spec: [['Range', '0 to 150 kgf'], ['Smallest reading', '2 kgf'], ['Step', '0.1 kgf'], ['Areas', 'Shoulder, elbow, hip, knee, ankle'], ['Works with', 'Phone app']],
      use: ['Physiotherapy clinics', 'Sports medicine', 'Home visits'],
      at: 'hand',
      img: ['Fitmust with its case and phone app', room('A therapist testing a person’s arm strength with Fitmust')]
    },
    {
      slug: 'diers-myoline', name: 'DIERS myoline', kind: 'Whole-body strength test', brand: 'DIERS',
      line: 'Up to 28 strength tests from one seat.',
      text: 'The person sits once and the machine measures the trunk, neck, shoulders, arms and legs. Nobody has to move to another device between tests.',
      good: ['One position for every test', 'Compares left and right', 'Can be used for biofeedback training'],
      spec: [['Test directions', 'Up to 28'], ['Type', 'Isometric'], ['Areas', 'Trunk, neck, shoulders, arms, legs']],
      use: ['Rehab centres', 'Orthopaedic centres', 'Sports medicine'],
      at: 'whole',
      img: [room('A person seated in the DIERS myoline beside an illustration of the muscles')]
    }
  ]],
  ['Motion and muscle activity', [
    {
      slug: 'exar', name: 'EXAR', kind: 'Camera motion tracking',
      line: 'A camera that follows the joints as you move.',
      text: 'EXAR watches a person move and draws the joints on screen. It can be used for walking, balance tests and exercise, and gives feedback on how the movement looks.',
      good: ['One small unit and one camera', 'Shows joint angles as the person moves', 'For gait, Berg balance test and biomechanics', 'Feedback the person can understand'],
      spec: [['Uses', 'Gait, Berg test, biomechanics'], ['In the set', 'Processing unit and camera'], ['Feedback', 'Coaching notes for each person']],
      use: ['Physiotherapy clinics', 'Sports training', 'Research'],
      at: 'whole',
      img: ['The EXAR unit with its camera', 'EXAR recording a runner on a treadmill', 'Joint lines drawn over a person as they stretch']
    },
    {
      slug: 'noraxon-ultium-emg', name: 'Noraxon Ultium EMG', kind: 'Wireless muscle sensors', brand: 'Noraxon',
      line: 'See which muscle works, and when.',
      text: 'Small wireless sensors stick to the skin over each muscle. They record muscle activity and movement together, so timing and effort can be compared during a real task.',
      good: ['No cables to the person', 'Records muscle and movement at once', 'Recovers data if the signal drops', 'Lifetime battery replacement for each sensor'],
      spec: [['Sampling', 'Up to 4,000 times a second'], ['Noise', 'Under 1 µV RMS'], ['Movement', 'Built-in IMU'], ['Add-ons', 'SmartLeads for other kinds of measurement']],
      use: ['Research', 'Sports science', 'Rehab centres'],
      at: 'whole',
      img: ['Noraxon sensors in their charging dock', 'Sensors on a person’s shoulder, back and arm']
    }
  ]],
  ['Walking, balance and force', [
    {
      slug: 'axelero', name: 'Axelero Gait & Balance', kind: 'Gait and balance treadmill',
      line: 'Trains the walk and measures it, on the same belt.',
      text: 'The treadmill reads each step while a large screen shows the person how evenly they are walking. The therapist sees step time, length and balance as it happens.',
      good: ['Live picture of left and right', 'Built-in walking and balance tests', 'Starts very slowly, from 0.2 km/h', 'Handrails move in height and width'],
      spec: [['Tests', '6-minute walk, limits of stability, Romberg'], ['Speed', '0.2 to 10 km/h'], ['Belt', '140 × 52 cm'], ['Display', '43-inch'], ['User weight', 'Up to 160 kg'], ['Handrails', '43 to 69 cm apart, 66 to 94.5 cm high'], ['Size', '256 × 78 × 195 cm'], ['Weight', '200 kg']],
      use: ['Neuro rehab', 'Hospitals', 'Rehab centres'],
      img: [room('A person walking on Axelero towards its large screen'), 'Axelero seen closer, with its handrails and screen']
    },
    {
      slug: 'ohm-12000', name: 'OHM 12000', kind: 'Walking pressure mat',
      line: '11,502 sensors under one walkway.',
      text: 'The person walks across a long, flat mat. It records where each foot lands, how the pressure moves, and how evenly the two sides share the load.',
      good: ['Long enough to capture a full stride', 'Reports on posture, symmetry and load', 'Results can be exported for research'],
      spec: [['Sensors', '11,502'], ['Records', 'Full stride and gait cycle'], ['Reports', 'Posture, motion symmetry, load balance']],
      use: ['Hospitals', 'Sports science', 'Research'],
      img: [room('A person walking barefoot across the OHM 12000 mat')]
    },
    {
      slug: 'athletix-force', name: 'Athletix Force', kind: 'Portable force plates',
      line: 'Two plates that feel every jump, push and landing.',
      text: 'The person stands, jumps or pulls on two metal plates. The software shows how much force each leg makes, how fast, and how it compares with last time.',
      good: ['Compares left and right leg', 'More than 20 measures from each test', 'Works on battery, anywhere', 'Keeps a history for each athlete'],
      spec: [['Model', 'T137'], ['Plates', 'Two, 610 × 360 × 52 mm'], ['Weight', '10.5 kg each'], ['Range', '0 to 10 kN'], ['Accuracy', 'Within 0.1%'], ['Sampling', '1,000 Hz'], ['Battery', 'Up to 10 hours'], ['Connection', 'Bluetooth'], ['Tests', 'Mid-thigh pull, countermovement jump, drop jump, rebound jump, land and hold, quiet stand'], ['Included', 'Carry case']],
      use: ['Sports teams', 'Sports science', 'Rehab centres'],
      img: ['The two Athletix force plates', room('An athlete pulling a bar while standing on the plates'), room('Results on the Athletix tablet app')]
    }
  ]]
];
