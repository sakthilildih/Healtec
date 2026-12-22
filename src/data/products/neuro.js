import { room } from './room.js';

const implants = 'Not for people with a pacemaker or other implanted electronics. A clinician checks this before the first session.';
const trained = 'Used by, or under the direction of, a trained professional.';

export default [
  ['Brain and nerve stimulation', [
    {
      slug: 'magrex-t', name: 'MagRex-T', kind: 'Transcranial magnetic stimulation',
      line: 'Magnetic pulses to a chosen part of the brain, with no surgery.',
      text: 'MagRex-T is a TMS system. A coil held beside the head sends magnetic pulses to the area a specialist has chosen. The person stays awake and seated for the whole session.',
      good: ['No surgery, anaesthesia or implanted electrodes', 'The arm turns through 360° and holds the coil steady', 'Three ways to stimulate: TMS, rTMS and theta burst', '30 ready programmes', 'Water-cooled for longer sessions'],
      spec: [['Modes', 'TMS, rTMS, TBS'], ['Intensity', 'Up to 7.5 tesla'], ['Frequency', '1 to 150 Hz'], ['Programmes', '30 basic'], ['Display', '10.1-inch touchscreen'], ['Cooling', 'Water'], ['Arm', '360° rotation']],
      use: ['Neurology departments', 'Psychiatry departments', 'Rehab hospitals'],
      note: `Only a qualified specialist should choose and run a treatment plan. ${implants}`,
      img: ['MagRex-T unit with its coil on an arm', room('A seated person with the MagRex-T coil placed above the head')]
    },
    {
      slug: 'soterix-4x1', name: 'Soterix 4×1 HD-tES adaptor', kind: 'High-definition stimulation', brand: 'Soterix Medical',
      line: 'Turns a two-channel stimulator into a focused one.',
      text: 'This adaptor connects to a two-channel Soterix Medical stimulator and spreads the current over a ring of small electrodes. The stimulation then stays closer to the area being studied or trained.',
      good: ['Focuses the current with one centre and four ring electrodes', 'One connector cable from the stimulator', 'Built-in check of each electrode’s contact', 'Works with several types of current'],
      spec: [['Works with', 'A two-channel Soterix Medical stimulator'], ['Types', 'HD-tDCS, tACS, tRNS, tPCS, tODCS'], ['Electrodes', '4 × 1 ring'], ['Stand-alone', 'No, it needs the stimulator']],
      use: ['Neuroscience research', 'Neuro rehab centres'],
      note: trained,
      img: ['Head model wearing the 4×1 electrodes, wired to the stimulator', 'The 4×1 HD-tES adaptor', 'A person wearing the electrode cap', 'How the five electrodes sit on the head']
    },
    {
      slug: 'mega-xp', name: 'Mega XP', kind: 'FES, EMS, TENS and DC',
      line: 'Eight channels, enough for two people at once.',
      text: 'An electrical stimulator that makes muscles work in a set order, so a movement such as lifting the foot can be practised. The software lets the therapist build and save patterns.',
      good: ['Eight independent channels', 'Two people can train at the same time', 'Stores 100 treatment patterns', 'Hand and foot switches start each movement on cue', 'Comes on a trolley'],
      spec: [['Modes', 'FES, EMS, TENS, DC'], ['Channels', '8, independent'], ['Output', '0 to 99 mA, constant current'], ['Frequency', '1 to 200 Hz'], ['Pulse width', '50 µs to 50 ms'], ['Waveform', 'Monophasic or biphasic rectangular'], ['Time', '5 to 95 minutes'], ['Size', '291 × 190 × 100 mm'], ['Weight', '1.7 kg without the trolley'], ['Power', '110 to 230 V, 50/60 Hz, 30 W']],
      use: ['Neuro rehab centres', 'Physiotherapy departments'],
      note: implants, at: 'thigh',
      img: ['Mega XP on its trolley with electrodes and switches', room('Close view of the Mega XP control panel')]
    },
    {
      slug: 'fes-pro', name: 'FES PRO', kind: 'Pocket four-channel stimulator',
      line: 'Four channels in a 370-gram unit.',
      text: 'A small battery-powered stimulator that helps muscles contract during a movement. Light enough to wear or carry while the person walks or reaches.',
      good: ['Fits in one hand', 'Four channels, each with its own level', 'Hand or foot switch can trigger the movement', 'Clear colour screen'],
      spec: [['Channels', '4'], ['Output', 'Up to 99 mA, constant current'], ['Frequency', '1 to 99 Hz'], ['Pulse width', '100 to 500 µs'], ['Size', '104 × 33 × 166 mm'], ['Weight', '370 g'], ['Battery', '3.7 V lithium-ion, two cells']],
      use: ['Neuro rehab centres', 'Home programmes set by a therapist'],
      note: implants, at: 'thigh',
      img: ['FES PRO hand-held stimulator with its screen on']
    },
    {
      slug: 'myoplus-4-pro', name: 'MyoPlus 4 Pro', kind: 'EMG biofeedback and stimulation',
      line: 'Shows the muscle working, then adds help on cue.',
      text: 'MyoPlus reads the small electrical signal a muscle makes and draws it on a screen. When the person’s own effort passes a set level, it can add stimulation to finish the movement.',
      good: ['Effort becomes visible, even when movement is small', 'Stimulation starts from the person’s own effort', 'Games and templates make repetition easier', 'On-screen guide for placing electrodes', 'Voice prompts and several languages'],
      spec: [['Stimulation', '4 channels'], ['EMG', '2 channels'], ['Modes', 'TENS, NMES, FES, EMG, ETS'], ['Preset groups', 'Continence, Sports, Rehab'], ['Programmes', 'Up to 5 time phases each'], ['Threshold', 'Manual or automatic']],
      use: ['Physiotherapy clinics', 'Neuro rehab', 'Pelvic health'],
      note: implants, at: 'thigh',
      img: ['MyoPlus 4 Pro on its stand', 'The MyoPlus home screen']
    },
    {
      slug: 'vitalstim-plus', name: 'VitalStim Plus', kind: 'Swallowing therapy', brand: 'Chattanooga',
      line: 'For training the muscles used to swallow.',
      text: 'Small electrodes on the neck and face stimulate the swallowing muscles while the person practises with a therapist. It can also show muscle activity on screen, so the person sees each effort.',
      good: ['Made for swallowing therapy', 'Stimulation and muscle feedback in one hand-held unit', 'Can wait for the person’s own effort before it stimulates', 'Results can be saved to a computer'],
      spec: [['Channels', 'Up to 4'], ['Feedback', 'Surface EMG'], ['Combined', 'EMG with triggered stimulation'], ['Data', 'Export to PC']],
      use: ['Speech and swallowing therapy', 'Hospitals', 'Neuro rehab'],
      note: `Used with a clinician trained in swallowing therapy. ${implants}`, at: 'throat',
      img: ['VitalStim Plus hand-held unit', 'A therapist guiding a person through swallowing practice with VitalStim Plus']
    }
  ]],
  ['Bedside and seated trainers', [
    {
      slug: 'supa', name: 'SUPA', kind: 'Bedside cycling trainer', brand: 'ReHAX',
      line: 'Reaches over the bed, so training can begin lying down.',
      text: 'SUPA is for people who cannot yet move to a chair. Its long arm places the pedals over the bed, and the motor can move the legs, assist them or work against them.',
      good: ['Movement can start while the person is still in bed', 'Passive, assisted, active and isokinetic training', 'Shows how much each side is doing', 'Senses a spasm and responds', 'Six games to keep people going'],
      spec: [['Position', 'Lying in bed'], ['Speed', '1 to 60 rpm'], ['Resistance', '0 to 20'], ['Session', '1 to 60 minutes'], ['Spasm sensitivity', '6 levels'], ['Motor power', 'High, mid or low'], ['Protection', 'Spasm, emergency stop, overspeed'], ['Arms and legs together', 'No']],
      use: ['Intensive care', 'Hospital wards', 'Rehab centres'],
      note: trained, at: 'thigh',
      img: [room('SUPA with its long arm, pedals and screen'), room('A person lying in bed with both legs on SUPA')]
    },
    {
      slug: 'reva', name: 'REVA', kind: 'Arm and leg trainer',
      line: 'Arms and legs together, from a chair or wheelchair.',
      text: 'REVA is the next step after bedside work. The person sits in a chair or wheelchair and turns hand and foot cranks at the same time. The motor helps, or works against them.',
      good: ['Trains arms and legs in one session', 'No need to leave the wheelchair', 'Passive, assisted, active and isokinetic training', 'Shows left and right effort as a percentage', 'Six games'],
      spec: [['Position', 'Seated, chair or wheelchair'], ['Speed', '1 to 60 rpm'], ['Resistance', '0 to 20'], ['Session', '1 to 60 minutes'], ['Spasm sensitivity', '6 levels'], ['Protection', 'Spasm, emergency stop, overspeed'], ['Arms and legs together', 'Yes']],
      use: ['Therapy rooms', 'Rehab gyms', 'Outpatient clinics'],
      note: trained, at: 'whole',
      img: [room('REVA with its hand cranks, pedals and screen'), room('A person in a wheelchair training on REVA'), room('REVA in use, seen from the front')]
    },
    {
      slug: 'mobi-l-pro', name: 'Mobi-L Pro', kind: 'Robotic trainer for many joints', brand: 'Rymo',
      line: 'One robot for the shoulder, elbow, wrist, hip, knee and ankle.',
      text: 'Mobi-L Pro changes attachments to train one joint at a time. It can move the limb, help it or resist it, while the person plays a game or practises a daily task such as turning a key.',
      good: ['Eight or more joint movements on one machine', 'Helps when the person is weak and resists as they grow stronger', 'More than 45 games and virtual daily tasks', 'Door knob, steering wheel and key attachments', 'Measures progress and makes reports'],
      spec: [['Joints', 'Shoulder, elbow, forearm, wrist, hip, knee, ankle'], ['Assisted', 'Continuous, triggered, active assisted, assisted with resistance'], ['Resisted', 'Active, dynamic, isometric, elastic'], ['Software', 'Assessment, 2D games, 3D daily tasks, data analysis']],
      use: ['Neuro rehab centres', 'Orthopaedic rehab', 'Physiotherapy clinics'],
      at: 'whole',
      img: ['Mobi-L Pro on its wheeled stand', 'The joints Mobi-L Pro trains and the attachment for each']
    },
    {
      slug: 'cognicycle', name: 'CogniCycle', kind: 'Cycling with thinking tasks',
      line: 'Pedal and think at the same time.',
      text: 'CogniCycle joins a motorised leg trainer to a touchscreen. While the legs turn, the person matches shapes, remembers pictures or follows an order.',
      good: ['Trains body and mind in one session', 'Seven thinking exercises, five levels each', 'The motor can turn the pedals, or the person can', 'Clear reports of accuracy, response time and speed'],
      spec: [['Exercises', '7'], ['Difficulty', '5 levels'], ['Motor speed', '1 to 60 rpm'], ['Resistance', '20 levels'], ['System', 'Android'], ['Report', 'Date, accuracy, response time, running time, speed, load']],
      use: ['Neuro rehab', 'Senior care', 'Memory programmes'],
      img: [room('A person pedalling and touching a picture on the CogniCycle screen'), 'The CogniCycle set-up and exercise screens']
    }
  ]],
  ['Walking robots', [
    {
      slug: 'r-gait', name: 'R-GAIT', kind: 'Robotic gait trainer', brand: 'BTL',
      line: 'Guides both feet through a natural step, again and again.',
      text: 'The person stands in a harness with each foot on a moving plate. The plates trace the path of a normal step, including the push from the toes, so walking can be practised from an early stage.',
      good: ['Supports early practice, while the harness carries weight', 'Moves the foot the way a real step does', 'Live feedback on a large screen', 'For adults, and for children from 80 cm tall', 'Reports show progress over time'],
      spec: [['Type', 'End-effector'], ['User height', 'From 80 cm'], ['Feedback', 'Live gait biofeedback'], ['Reports', 'Can be saved and exported']],
      use: ['Rehab hospitals', 'Neuro rehab centres'],
      note: trained, at: 'foot',
      img: ['A person in a harness on R-GAIT, facing a game on a large screen', 'R-GAIT with a person standing on its moving foot plates']
    },
    {
      slug: 'btl-exo', name: 'BTL EXO', kind: 'Wearable walking robot', brand: 'BTL',
      line: 'A motorised frame, worn on the legs.',
      text: 'BTL EXO straps to the hips and legs. Its motors move the joints, help them, or let the person lead, so the same device suits several stages of walking practice.',
      good: ['Walks with the person across a real floor', 'Passive, assisted and active movement', 'A step-by-step path from more help to less', 'Quick to put on'],
      spec: [['Type', 'Wearable lower-limb exoskeleton'], ['Modes', 'Passive, active-assisted, active']],
      use: ['Rehab hospitals', 'Neuro rehab centres'],
      note: trained, at: 'thigh',
      img: ['A person walking with crutches while wearing BTL EXO', 'The BTL EXO frame on its own']
    },
    {
      slug: 'robowalker', name: 'RoboWalker', kind: 'Exoskeleton in a walking frame', brand: 'ReHAX',
      line: 'Powered legs inside a stable frame on wheels.',
      text: 'RoboWalker moves the hips and knees in step with the person while a wheeled frame keeps them upright. It is made for practising standing, stepping and walking over the floor.',
      good: ['Stable frame with hand grips and back support', 'Five training modes, from fully guided to resisted', 'Walk on the spot or across the room', 'Runs on a battery'],
      spec: [['Modes', 'Passive, walking in place, active, backward, resistance'], ['WAL-D1', '80 × 100 × 120 cm'], ['WAL-D2', '80 × 100 × 130 cm'], ['User weight', 'Up to 120 kg'], ['Age', '18 to 70 years'], ['Battery', '21 Ah']],
      use: ['Rehab centres', 'Hospitals', 'Physiotherapy clinics'],
      note: trained, at: 'thigh',
      img: [room('A woman standing in RoboWalker beside a hospital bed'), 'RoboWalker with its frame, hand grips and powered legs', room('A man walking forward in RoboWalker')]
    },
    {
      slug: 'robomill', name: 'RoboMill', kind: 'Lower-limb gait trainer', brand: 'ReHAX',
      line: 'Both legs together, or just the one that needs it.',
      text: 'RoboMill holds the pelvis and forearms and guides the legs through a walking pattern. The therapist can train both legs or choose the left or right.',
      good: ['Focus on one leg or both', 'Pelvic belt and padded forearm rests', 'Adjusts to the person’s body', 'Castors lock in place', 'Side rack for storage'],
      spec: [['Modes', 'Walking, left leg, right leg'], ['User weight', 'Up to 120 kg'], ['Age', '18 to 70 years'], ['Weight', '102 kg'], ['Shipping weight', '141 kg']],
      use: ['Rehab centres', 'Hospitals', 'Physiotherapy clinics'],
      note: trained, at: 'thigh',
      img: [room('A man standing in RoboMill in a therapy gym'), 'RoboMill with its forearm rests and pelvic belt', room('A man in RoboMill, seen from the front')]
    }
  ]],
  ['Body-weight support', [
    {
      slug: 'zevya', name: 'ZEVYA', kind: 'Ceiling body-weight support', brand: 'ReHAX',
      line: 'A ceiling harness that carries part of your weight.',
      text: 'ZEVYA holds part of the person’s weight from above while they walk, climb steps or stand up. The track is planned around your room, and there are five models to choose from.',
      good: ['Leaves the floor clear for real walking', 'Gives people confidence to try', 'Takes lifting strain off the therapist', 'Track shaped to fit your room', 'For adults and children'],
      spec: [['Zevya-1', 'Vertical lift'], ['Zevya-2', 'Adds weight measurement'], ['Zevya-3', 'Adds powered travel and fixed-point lock'], ['Zevya-4', 'Adds CPM mode with set speed'], ['Zevya-C', 'Dynamic support that follows the person, including stairs and sit-to-stand']],
      use: ['Rehab centres', 'Hospitals', 'Children’s therapy'],
      note: trained, at: 'whole',
      img: [room('A man walking with a cane, held by the ZEVYA ceiling harness'), room('A person coming down wooden steps with ZEVYA support'), room('A child in the ZEVYA harness with a therapist')]
    },
    {
      slug: 'leva', name: 'LEVA', kind: 'Air-pressure treadmill',
      line: 'Walk or run at part of your body weight.',
      text: 'The lower body is sealed inside an air chamber. Raising the pressure lifts the person gently, so the legs carry only the share of weight the therapist chooses. That share grows as strength returns.',
      good: ['Less load on hips, knees and ankles', 'Walking practice can begin earlier', 'Weight goes back on in small, controlled steps', 'Can be paired with virtual scenes'],
      spec: [['Method', 'Differential air pressure'], ['Movement', 'Walking and running'], ['Load', 'Set as a percentage of body weight'], ['Optional', 'Virtual and interactive training scenes']],
      use: ['Orthopaedic rehab', 'Neuro rehab', 'Sports teams'],
      note: trained, at: 'thigh',
      img: [room('A man running inside the LEVA air chamber')]
    },
    {
      slug: 'r-force', name: 'R-Force', kind: 'Zero-gravity treadmill', brand: 'BTL',
      line: 'Support from 0 to 100% of body weight.',
      text: 'R-Force lifts the person with air pressure while they walk or run. The bag is clear all the way round, so the therapist can watch every step, and a wide-angle camera adds a closer view.',
      good: ['Any level of support, from none to full', 'See-through bag and built-in camera', 'Walks backward and uphill too', 'Live games and feedback', 'Patient records and PDF reports'],
      spec: [['Support', '0 to 100% of body weight'], ['Top speed', '25 km/h'], ['Reverse', 'Up to 8 km/h'], ['Incline', '0 to 15%'], ['Display', '12.1-inch touchscreen'], ['Bag', '360° see-through'], ['Camera', 'Wide-angle'], ['Also included', 'Preset protocols, patient database, exercise library, safety lanyard and harness']],
      use: ['Rehab hospitals', 'Sports medicine', 'Orthopaedic centres'],
      note: trained, at: 'thigh',
      img: ['A person running in the R-Force treadmill', 'The R-Force control screen']
    },
    {
      slug: 'dynamic-unloading-system', name: 'Dynamic unloading system', kind: 'Mobile body-weight support',
      line: 'A wheeled frame and harness that take some of the weight.',
      text: 'The harness hangs from a column on a wide wheeled base. It holds part of the person’s weight for standing or walking practice, over the floor or between parallel bars.',
      good: ['Moves to where the person is', 'Column adjusts to the person’s height', 'Leaves the therapist’s hands free', 'Open base lets a wheelchair come in close'],
      spec: [['Type', 'Mobile frame with harness'], ['Column', 'Height adjustable'], ['Base', 'Four castors']],
      use: ['Rehab centres', 'Hospitals', 'Physiotherapy clinics'],
      note: trained, at: 'whole',
      img: ['Unloading frame with its harness', room('The unloading system standing over parallel bars in a clinic')]
    }
  ]],
  ['Standing, balance and transfer', [
    {
      slug: 'mova', name: 'MOVA', kind: 'Dynamic standing frame', brand: 'ReHAX',
      line: 'Lean, shift and reach while the frame holds you.',
      text: 'MOVA holds the person at the hips and knees while the frame tilts with them. They practise leaning and shifting weight in every direction, even if they cannot yet stand alone. MOVA PRO adds games and measurements.',
      good: ['Suits people who cannot yet stand alone', 'Springs set how freely the frame moves', 'Quick to set up', 'Made for daily use in clinics and at home', 'MOVA PRO saves and compares results'],
      spec: [['User height', '135 to 200 cm'], ['User weight', 'Up to 140 kg'], ['Trains', 'Posture, balance reactions, dual tasks, muscle power'], ['MOVA PRO', 'Adds assessment, training and gaming software']],
      use: ['Rehab centres', 'Hospitals', 'Home use'],
      note: trained, at: 'whole',
      img: [room('A man standing in the MOVA frame and reaching towards a therapist'), room('Reaching, standing and leaning sideways in MOVA'), room('A person playing a game while standing in MOVA PRO')]
    },
    {
      slug: 'mend', name: 'Mend', kind: 'Balance trainer', brand: 'Rymo',
      line: 'A 3 kg balance board with games. Ready in ten seconds.',
      text: 'Stand on the board and steer a game by shifting your weight. Mend measures how steadily you move, and it is light enough to take on home visits.',
      good: ['Set up in under ten seconds', 'Light enough to carry', 'Four training modes, still and moving', 'Graphs show progress at a glance'],
      spec: [['Weight', '3 kg'], ['Exercises', 'More than 10'], ['Modes', '4'], ['Games', '6, with 3 levels each']],
      use: ['Clinics', 'Home visits', 'Senior care', 'Sports training'],
      at: 'foot',
      img: [room('The round Mend balance board with its tablet'), room('A Mend board inside a frame with handrails'), 'A man balancing on Mend while watching the screen']
    },
    {
      slug: 'flexmo', name: 'Flexmo', kind: 'Sit-to-stand lift',
      line: 'From sitting to standing, with the person helping.',
      text: 'Feet stay on the platform and knees rest against a pad while the lift supports the upper body. The person takes part in the stand rather than being carried.',
      good: ['Helps people take part in standing up', 'Moves between bed, chair, commode and toilet', 'Less lifting for nurses and family', 'A small table on the front, for activities during the session'],
      spec: [['Position', 'Partial or full standing'], ['Supports', 'Upper body, with foot platform and knee pad'], ['The person must', 'Take most of their own weight when standing, and control their head and upper body']],
      use: ['Hospitals', 'Senior care', 'Home use'],
      note: trained, at: 'whole',
      img: [room('The Flexmo sit-to-stand lift with its small table'), room('A man in Flexmo doing a table activity with a therapist'), room('Flexmo brought up to a wheelchair for a transfer'), room('A man raised to standing in Flexmo')]
    },
    {
      slug: 'bobath-table', name: 'Bobath table', kind: 'Wide treatment table',
      line: 'Room to roll, sit and move.',
      text: 'A wide, low treatment table for floor-style therapy at a comfortable height. The person can roll, sit up and practise reaching with the therapist beside them on the same surface.',
      good: ['Wide padded surface for rolling and sitting practice', 'Raises and lowers for easy transfers', 'Head section lifts for support'],
      spec: [['Surface', 'Padded, two sections'], ['Height', 'Adjustable']],
      use: ['Neuro rehab', 'Physiotherapy clinics', 'Hospitals'],
      at: 'whole',
      img: [room('A wide blue Bobath table in a clinic')]
    },
    {
      slug: 'tilt-table', name: 'Tilt table', kind: 'Early standing table',
      line: 'Standing again, a few degrees at a time.',
      text: 'The person lies down, is held by straps, and the table slowly tilts them upright. It is often the first step towards standing after a long time in bed.',
      good: ['Goes from lying flat to upright in small steps', 'Straps and foot supports hold the person steady', 'Castors for moving between rooms'],
      spec: [['Surface', 'Padded, with safety straps'], ['Foot supports', 'Separate left and right'], ['Base', 'Four castors']],
      use: ['Hospitals', 'Intensive care', 'Neuro rehab'],
      note: trained, at: 'whole',
      img: [room('A tilt table with straps and foot supports')]
    }
  ]],
  ['Hand and arm', [
    {
      slug: 'r-touch-elite', name: 'R-touch elite', kind: 'Robotic glove', brand: 'BTL',
      line: 'A sensor glove that helps the hand open, close and grip.',
      text: 'The glove moves the fingers, helps them, or copies what the stronger hand does. An arm support takes the weight of the arm, so the person can practise with real objects.',
      good: ['Passive, assisted and two-handed mirror training', 'Practise with a real cup or ball', 'Picture, sound and voice feedback', 'Arm support takes the weight'],
      spec: [['Modes', 'Passive, active-assisted, two-handed mirror'], ['Feedback', '3D animation, sound, voice'], ['Arm support', 'Anti-gravity'], ['Build', 'Portable']],
      use: ['Rehab hospitals', 'Hand therapy', 'Neuro rehab'],
      note: trained, at: 'hand',
      img: ['A woman training her hand at the R-touch elite table', room('A man using the R-touch elite glove with a screen'), 'A man practising with both hands on R-touch elite']
    },
    {
      slug: 'syrebo-sy-hr06e', name: 'Syrebo SY-HR06E', kind: 'Soft robotic glove', brand: 'Syrebo',
      line: 'Soft fingers of air that bend and straighten your own.',
      text: 'Air moves through a soft glove to open and close the hand. Training begins with the glove doing the work, then moves on to games and small everyday tasks.',
      good: ['Soft and light on the hand', 'Seven kinds of training, from passive to fine control', 'The healthy hand can lead the other in mirror training', 'Games for active practice'],
      spec: [['Training', 'Passive, assisted, resisted, task-based, games, mirror, fine motor'], ['Model', 'SY-HR06E']],
      use: ['Neuro rehab', 'Hand therapy', 'Hospitals'],
      note: trained, at: 'hand',
      img: ['Syrebo gloves, touchscreen and practice objects', 'Six kinds of hand training with the Syrebo glove']
    },
    {
      slug: 'rehabrelive-active-glove', name: 'RehabRelive Active Glove', kind: 'Sensor glove and gripper', brand: 'Galanto Innovations',
      line: 'A glove, a gripper and an app full of exercises.',
      text: 'Sensors in the glove follow each finger while the person plays a game on a tablet. The gripper adds strength training, and the app keeps a plan and a record for each person.',
      good: ['Universal fit, with sensors that follow each finger', 'Smart gripper for hand strength', 'Live feedback during each game', 'Separate plans, schedules and reports for each person'],
      spec: [['In the set', 'Glove, smart gripper, Android app'], ['Trains', 'Range of motion, strength, coordination'], ['Accounts', 'Many people on one app']],
      use: ['Physiotherapy clinics', 'Hand therapy', 'Neuro rehab'],
      at: 'hand',
      img: ['The RehabRelive glove in blue', 'The RehabRelive glove in teal', room('The RehabRelive set in its case'), room('A man playing a hand exercise game with the glove')]
    },
    {
      slug: 'ergo', name: 'ERGO and ERGO Lift', kind: 'Hand and arm training table',
      line: 'Many hand stations around one table.',
      text: 'A table fitted with knobs, grips, wheels and handles, each for a different movement of the hand or arm. ERGO Lift adds adjustable height, so wheelchairs fit underneath.',
      good: ['Several people can train together', 'Resistance is easy to adjust', 'Bending, turning, gripping and pinching in one place', 'ERGO Lift raises and lowers'],
      spec: [['Movements', 'Flexion, extension, rotation, grasp, pinch'], ['User height', '135 to 200 cm'], ['User weight', 'Up to 140 kg'], ['ERGO', 'Fixed height'], ['ERGO Lift', 'Adjustable height']],
      use: ['Occupational therapy rooms', 'Hand therapy', 'Rehab centres'],
      at: 'hand',
      img: [room('Four people training around the ERGO table'), room('The ERGO table being set up in a therapy gym'), room('A man training his arm at the ERGO table')]
    },
    {
      slug: 'ergo-vision', name: 'ERGO Vision', kind: 'Hand training table with games',
      line: 'The hand table, with a screen that plays back.',
      text: 'ERGO Vision builds a screen into the training table. Turning, gripping and pinching control simple games, and the table makes a report after each session.',
      good: ['Movements control games such as Balloon Pop and Pinch to Pick', 'Adjustable table height', 'Reports after each session', 'All the hand stations of ERGO'],
      spec: [['Movements', 'Flexion, extension, rotation, grasp, pinch'], ['Table height', 'Adjustable'], ['Games', 'Yes'], ['Reports', 'Yes']],
      use: ['Occupational therapy rooms', 'Hand therapy', 'Rehab centres'],
      at: 'hand',
      img: [room('A man training at ERGO Vision with a therapist'), 'ERGO Vision with its screen, hand stations and stools', room('A therapist guiding hand training at ERGO Vision'), 'Two ERGO Vision games: Balloon Pop and Pinch to Pick']
    }
  ]],
  ['Virtual and cognitive training', [
    {
      slug: 'rehametrics', name: 'Rehametrics', kind: 'Virtual rehab software',
      line: 'Over 240 exercises for body and mind, on one screen.',
      text: 'The person moves in front of a screen and the exercise answers. While they play, the software measures how far they reach, lean and step.',
      good: ['More than 85 physical exercises', 'More than 160 thinking exercises', 'Measures balance, joint range and step size', 'Plans can be set for each person'],
      spec: [['Physical', 'Balance, range, coordination, body control, endurance'], ['Cognitive', 'Attention, memory, perception, language, planning, daily tasks'], ['Measures', 'Base of support, centre of gravity, shoulder, elbow, hip and knee range, step height and width'], ['Type', 'Non-immersive, no headset']],
      use: ['Neuro rehab', 'Senior care', 'Hospitals'],
      at: 'brain',
      img: [room('A man in a wheelchair raising his arm during a Rehametrics exercise'), 'Nine Rehametrics sessions, standing and seated']
    },
    {
      slug: 'aura-xr', name: 'AURA XR', kind: 'Virtual reality rehab', brand: 'Rymo',
      line: 'Practise a day at home before going home.',
      text: 'With a headset on, the person practises everyday tasks in a virtual home before trying them in a real one. The therapist sees live measurements and sets the difficulty.',
      good: ['Seven everyday tasks to practise', 'Nine games with live scores', 'One-hand and two-hand modes', 'Measures five areas of ability and tracks change'],
      spec: [['Assessment', '5 areas, both hands'], ['Daily tasks', '7, with adjustable difficulty'], ['Games', '9'], ['Type', 'Immersive, with headset']],
      use: ['Neuro rehab', 'Occupational therapy', 'Hospitals'],
      note: trained, at: 'brain',
      img: ['The AURA XR headset and controllers', room('A person practising a kitchen task in AURA XR')]
    },
    {
      slug: 'nudge', name: 'Nudge', kind: 'Light-based reaction training', brand: 'Rymo',
      line: 'Touch the light before it changes.',
      text: 'Small wireless pods light up in different places, and the person taps or steps to them as fast as they can. It trains reaction, attention and movement together.',
      good: ['Works on a table, a wall or the floor', 'Eight training modes and ten games', 'No subscription. Every feature is included', 'PDF reports of reaction time and progress'],
      spec: [['Modes', '8'], ['Games', '10'], ['Reports', 'PDF'], ['Build', 'Wireless and portable']],
      use: ['Clinics', 'Sports training', 'Senior care', 'Schools'],
      at: 'brain',
      img: [room('Four Nudge light pods, each a different colour'), room('A man stepping to Nudge pods on the floor'), room('A man reaching for Nudge pods on a board')]
    }
  ]],
  ['For children', [
    {
      slug: 'robomill-kids', name: 'RoboMill Kids', kind: 'Gait trainer for children', brand: 'ReHAX',
      line: 'Walking practice across a real floor, in a child’s size.',
      text: 'The same idea as RoboMill, built for smaller bodies. It supports the child and guides the legs while they move forward over the ground.',
      good: ['Moves over real ground, not a belt', 'Train both legs, or the one that needs more practice', 'Adjusts as the child grows'],
      spec: [['Calf length', '210 to 510 mm'], ['User weight', 'Under 100 kg'], ['Weight', '82 kg'], ['Length', '105 cm'], ['Width', '100 cm'], ['Shipping weight', '125 kg']],
      use: ['Children’s rehab centres', 'Hospitals'],
      note: trained, at: 'thigh',
      img: [room('A child holding the grips of RoboMill Kids'), room('A child standing in RoboMill Kids')]
    },
    {
      slug: 'robokid', name: 'RoboKid', kind: 'Exoskeleton for children',
      line: 'A walking robot that fits children from 80 cm tall.',
      text: 'RoboKid wraps a child’s hips and legs in a light powered frame, held by a wheeled stand. It repeats a steady walking pattern that the therapist sets for each child.',
      good: ['Shaped for a child’s body', 'Hip width, length and height all adjust', 'Each child’s training can be set separately', 'Battery can be swapped, so sessions carry on'],
      spec: [['Model', 'KS-YDKF1'], ['Child’s height', '0.8 to 1.6 m'], ['Inner hip width', '260 to 350 mm'], ['Width', '640 to 730 mm'], ['Length', '660 to 750 mm'], ['Height', '1,225 to 1,330 mm'], ['Weight', '90 kg'], ['Battery', '4 hours, replaceable']],
      use: ['Children’s rehab centres', 'Hospitals'],
      note: trained, at: 'thigh',
      img: [room('A girl supported in the RoboKid exoskeleton'), room('A boy in RoboKid with a therapist'), room('A boy in RoboKid in a therapy room'), 'The RoboKid frame on its own']
    }
  ]],
  ['Nerve testing', [
    {
      slug: 'emg-octopus', name: 'EMG-Octopus', kind: 'EMG, NCS and EP system', brand: 'Clarity Medical',
      line: 'Nerve and muscle testing on one workstation.',
      text: 'EMG-Octopus records how well nerves carry signals and how muscles respond. It is a full workstation with computer, printer and stimulator on a trolley.',
      good: ['Up to 17 kinds of test', 'Everything on one trolley', 'Prints reports in the room'],
      spec: [['Tests', 'EMG, NCS and evoked potentials, up to 17'], ['Set-up', 'Trolley workstation'], ['Made in', 'India']],
      use: ['Neurology departments', 'Hospitals', 'Diagnostic centres'],
      note: trained, at: 'spine',
      img: ['EMG-Octopus workstation on its trolley']
    },
    {
      slug: 'easytrace', name: 'EasyTrace', kind: 'Portable EMG and NCS', brand: 'Clarity Medical',
      line: 'Two channels, a laptop and a USB cable.',
      text: 'A small two-channel unit that plugs into a laptop and takes its power from it. Made for clinics that need nerve tests without a full workstation.',
      good: ['Easy to carry between clinics', 'Powered from the laptop', 'Two channels'],
      spec: [['Channels', '2'], ['Power', 'USB'], ['Works with', 'Laptop computer'], ['Made in', 'India']],
      use: ['Neurology clinics', 'Hospitals', 'Diagnostic centres'],
      note: trained, at: 'spine',
      img: ['EasyTrace unit beside a laptop showing nerve signals']
    }
  ]]
];
