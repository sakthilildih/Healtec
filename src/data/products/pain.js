import { room } from './room.js';

const implants = 'Not for people with a pacemaker or other implanted electronics. A clinician checks this before the first session.';

export default [
  ['Spine tables', [
    {
      slug: 'raphael-707', name: 'Raphael 707', kind: 'Chiropractic and decompression table',
      line: 'Drops, flexion and traction, all moved by motor.',
      text: 'A powered table for hands-on spine work. It raises and lowers itself, and its three drops, flexion and traction are motor driven, so the practitioner can keep both hands on the patient.',
      good: ['Automatic drops, flexion and traction take the heavy work off the practitioner', 'Powered height makes getting on and off easier', 'Runs without an air compressor, so there is nothing extra to house or maintain'],
      spec: [['Movements', 'Decompression, 3 automatic drops, automatic flexion, automatic traction'], ['Width', '670 mm'], ['Length', '1,760 to 2,280 mm'], ['Height', '590 to 890 mm'], ['Weight', '135 kg'], ['Power', 'AC 220 V']],
      use: ['Physiotherapy clinics', 'Chiropractic practice', 'Spine centres'],
      img: ['Raphael 707 table in brown leather with its touchscreen stand', 'A person lying face down on the Raphael 707 while the table is adjusted']
    },
    {
      slug: '4d-decompression-table', name: 'Robotic 4D decompression table', kind: 'Spinal decompression table',
      line: 'Separate programmes for the neck and the lower back.',
      text: 'A motorised table that applies a controlled pull to the lower back or the neck. The therapist sets the angle and the programme on a touchscreen, then follows the session on a live chart.',
      good: ['Lower back and neck decompression on one table', 'Bending, side bending and rotation can be combined with the pull', 'Six ready programmes, or build your own', 'Keeps a treatment record for each patient', 'The patient holds an emergency switch'],
      spec: [['Lower back', 'Flexion, side bending and rotation, each with distraction'], ['Neck', 'Flexion with distraction'], ['Upper back', 'Manual side bending'], ['Programmes', '6 pre-set, plus custom'], ['Angle', 'Automatic calibration'], ['Display', '10-inch colour touchscreen on a movable stand'], ['Optional', 'Scoliosis attachment']],
      use: ['Physiotherapy clinics', 'Spine centres', 'Hospitals'],
      img: [room('The 4D decompression table set up in a bright clinic, with its touchscreen on a stand')]
    }
  ]],
  ['Magnetic stimulation', [
    {
      slug: 'magrex-p', name: 'MagRex-P', kind: 'Peripheral magnetic stimulation',
      line: 'Reaches nerve and muscle without touching the skin.',
      text: 'MagRex-P sends magnetic pulses to nerves, muscles and soft tissue. There are no electrodes to stick on, and the arm holds the coil in place so the therapist does not have to.',
      good: ['No contact and no electrodes', 'The arm turns through 360° to reach the back, shoulder or leg', '30 ready programmes and room for 30 of your own', 'Water-cooled coil'],
      spec: [['Intensity', 'Up to 7.5 tesla'], ['Frequency', '1 to 150 Hz'], ['Programmes', '30 basic + 30 custom'], ['Modulation', '4 modes'], ['Display', '10.1-inch touchscreen'], ['Cooling', 'Water'], ['Arm', '360° rotation']],
      use: ['Pain clinics', 'Orthopaedics', 'Physical medicine departments'],
      note: implants,
      img: [room('MagRex-P coil held against the lower back of a seated person'), room('MagRex-P coil placed at the shoulder')]
    },
    {
      slug: 'emkegel', name: 'emKEGEL', kind: 'Pelvic floor chair',
      line: 'Pelvic floor exercise in an armchair.',
      text: 'The magnetic coil sits under the seat of an ordinary-looking armchair. Its pulses make the pelvic floor muscles tighten and relax, which is the same action as a Kegel exercise.',
      good: ['The person simply sits. There is nothing to attach', 'A comfortable chair instead of a treatment couch', 'Runs from a MagRex unit on wheels'],
      spec: [['Session', '30 minutes'], ['Usual plan', '6 to 8 sessions, two or three times a week'], ['Coil', 'Built in under the seat']],
      use: ['Women’s health', 'Urology departments', 'Physiotherapy clinics'],
      note: implants, at: 'spine',
      img: [room('The emKEGEL armchair in grey fabric'), room('The coil and cable under the emKEGEL seat'), 'The MagRex unit that powers emKEGEL']
    }
  ]],
  ['Laser, shockwave and tecar', [
    {
      slug: 'g-box-plus', name: 'G Box Plus', kind: 'Class IV laser, 42 watts',
      line: 'Five wavelengths in a unit that weighs 4.2 kg.',
      text: 'A compact high-power laser for physiotherapy. Each of its five wavelengths reaches a different depth, and the handpieces change to suit a small point or a large muscle. A folding touchscreen guides the set-up.',
      good: ['Five wavelengths in one unit', 'Interchangeable handpieces, including a 30 mm massage lens', 'Continuous, single and repeat modes', 'Built-in battery, so it moves easily between rooms'],
      spec: [['Wavelengths', '635, 810, 915, 980 and 1064 nm'], ['Output', 'CW 40 W + 2 W, ISP 55 W + 2 W'], ['Pulse width', '10 µs to 3 s'], ['Repetition rate', '0.2 Hz to 20 kHz'], ['Delivery', 'Fibres of 400, 600 and 1000 µm, SMA905 connector'], ['Aiming beam', '635 nm, under 5 mW'], ['Cooling', 'Air and TEC'], ['Battery', '11.1 V, 9 Ah lithium-ion'], ['Size', '265 × 270 × 120 mm'], ['Weight', '4.2 kg, or 4.8 kg with battery'], ['Power', '100 to 240 V, 50/60 Hz']],
      use: ['Physiotherapy clinics', 'Sports medicine', 'Hospitals'],
      note: 'A Class IV laser. It needs trained staff, and protective eyewear for everyone in the room.',
      img: ['G Box Plus laser with its touchscreen open', 'G Box Plus on its trolley with handpieces laid out', 'The five laser handpieces side by side']
    },
    {
      slug: 'trueshock-pro', name: 'Trueshock Pro', kind: 'Pneumatic shockwave',
      line: 'Pressure from 0.5 to 10 bar, in steps of 0.1.',
      text: 'Shockwave therapy sends short pressure pulses into muscle and tendon through a handpiece. Trueshock Pro sets pressure and speed in fine steps, with heads for large muscles, small points and the area beside the spine.',
      good: ['Fine control over pressure and speed', 'Transmitters from 6 to 35 mm, for small points or large muscles', 'Three spine heads, from 20 to 35 mm', 'Large 12.1-inch touchscreen'],
      spec: [['Type', 'Pneumatic'], ['Pressure', '0.5 to 10.0 bar, steps of 0.1'], ['Frequency', '1 to 21 Hz, steps of 1'], ['Transmitters', 'A6, D15, R15, F15, D20, D35, with spine and fascia heads'], ['Handpiece service', 'Every 2,000,000 shots'], ['Size', '38 × 37 × 21 cm'], ['Weight', '8 kg']],
      use: ['Physiotherapy clinics', 'Sports medicine', 'Orthopaedic departments'],
      img: ['Trueshock Pro shockwave unit with its handpiece', 'Three curved heads for use beside the spine', 'Six transmitters in different sizes']
    },
    {
      slug: 'elite-400', name: 'Elite 400', kind: 'Tecar, Hi-TENS and Hi-EMS',
      line: 'Deep warmth and electrical stimulation from one trolley.',
      text: 'Tecar uses radio-frequency energy to warm tissue from the inside. Elite 400 adds two kinds of electrical stimulation, so the therapist can move from warming to muscle work without changing machine.',
      good: ['Three technologies on one trolley', 'Two channels', 'Hand-held, fixed and bracelet electrodes included', 'Four electrode sizes of each type, for small and large areas'],
      spec: [['Power', '4 × 100 W'], ['Tecar', '300, 500 and 1000 kHz'], ['Hi-TENS', '2, 5 and 25 Hz: manual, acute, chronic'], ['Hi-EMS', '1500 and 4000 Hz: focal, radial, drain, dynamic'], ['CET modes', 'Deep, soft, dynamic'], ['Combined modes', 'MX pulse, and SWAP between RET and Hi-TENS'], ['In the box', '2 handles, 11 electrodes, 2 bracelets, 2 fixed pads, cables, return plate, trolley']],
      use: ['Physiotherapy clinics', 'Sports medicine'],
      note: implants,
      img: ['Elite 400 on its trolley with electrodes', room('Close view of the Elite 400 electrodes in their holders')]
    }
  ]],
  ['Cold and compression', [
    {
      slug: 'cryo-cooler-air', name: 'Cryo Cooler Air', kind: 'Cold air therapy',
      line: 'Cold air at −30 °C, with nothing to refill.',
      text: 'A steady stream of cold air cools the skin quickly before or after exercise and manual therapy. The unit makes its own cold air, so there are no gas bottles or packs to buy.',
      good: ['No consumables, so it can run all day', 'Cools without touching the skin', 'The hose aims at exactly the area being treated', 'Rolls between rooms on castors'],
      spec: [['Air temperature', '−30 °C'], ['Consumables', 'None'], ['Moves on', 'Four castors']],
      use: ['Physiotherapy clinics', 'Sports medicine', 'Hospitals'],
      at: 'thigh',
      img: ['Cryo Cooler Air unit with its hose']
    },
    {
      slug: 'hanso-icy-push', name: 'Hanso Icy Push', kind: 'Cold and compression',
      line: 'Cold and pulsing pressure in one carry box.',
      text: 'Icy Push cools a wrap around the joint while it gently squeezes and releases. It is small enough to carry to the ground, the gym or a patient’s home.',
      good: ['Wraps for ankle, knee, leg, hip, back, shoulder, elbow and hand', 'Nine pre-set modes', 'Quiet while it works', 'Light, with a carry handle'],
      spec: [['Modes', '9 pre-set'], ['Timer', '20, 40 or 60 minutes'], ['Reservoir', '3.6 litres'], ['Display', '1.8-inch LCD'], ['Size', '340 × 178 × 202 mm'], ['Weight', '1.78 kg']],
      use: ['Sports teams', 'Clinics', 'Home visits'],
      at: 'thigh',
      img: ['Hanso Icy Push in red with its hose', room('Icy Push with wraps for the ankle, knee, shoulder, back and leg'), 'The Icy Push screen, buttons and timer settings']
    },
    {
      slug: 'game-ready', name: 'Game Ready', kind: 'Cold and compression',
      line: 'Cold and pressure, shaped to the joint.',
      text: 'Game Ready wraps deliver cold and pulsing air pressure at the same time. Each wrap is cut for one part of the body, so more of it stays in contact with the skin.',
      good: ['Cold and compression together', 'Wraps for ankle, knee, back, shoulder, elbow and wrist', 'Battery pack and carry bag available', 'Small enough for a ward, clinic or team room'],
      spec: [['Wraps', 'Ankle, knee, back, shoulder, elbow, wrist'], ['Size', '19 × 40 × 20 cm'], ['Weight', '3.3 kg'], ['Power', 'Mains, or an optional battery pack']],
      use: ['Sports teams', 'Hospitals', 'Clinics', 'Home use'],
      at: 'thigh',
      img: ['Game Ready unit with its hose and red carry bag', 'A Game Ready shoulder wrap in use']
    }
  ]]
];
