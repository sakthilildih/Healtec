import { room } from './room.js';

export default [
  ['Cold', [
    {
      slug: 'cryo-hybrid', name: 'Cryo Hybrid', kind: 'Whole-body cold chamber',
      line: 'Fully electric, with no nitrogen to order.',
      text: 'The person stands inside while cold air moves evenly around the body. Because Cryo Hybrid is electric, there are no gas deliveries to arrange. Voice prompts guide each session.',
      good: ['No nitrogen, so no gas supply to manage', 'Cold air spread evenly around the body', 'Gets cold quickly, so there is less waiting', '21-inch touchscreen and voice prompts', 'About 4.7 kWh for each hour of use'],
      spec: [['Cooling', 'Electric, nitrogen-free'], ['Cold sensation', 'Feels like down to −110 °C'], ['Energy use', 'About 4.7 kWh per hour'], ['Display', '21-inch touchscreen']],
      use: ['Sports recovery', 'Wellness centres', 'Rehab centres'],
      note: 'Whole-body cold does not suit everyone. Each person should be screened by a clinician first.',
      img: ['Cryo Hybrid chamber in white with its door closed', 'Cryo Hybrid with the door open and a figure showing where a person stands']
    }
  ]],
  ['Water', [
    {
      slug: 'hydrozen', name: 'HYDROZEN', kind: 'Underwater treadmill',
      line: 'Water carries the weight while the legs practise.',
      text: 'A treadmill inside a glass-sided water chamber. The water supports the body and slows each movement, so walking and running put less load on the joints.',
      good: ['Water depth, belt speed and training mode set from one screen', 'Clear sides let the therapist watch each step', 'Smooth changes of speed', 'Emergency stop control'],
      spec: [['Controls', 'Speed, water depth, water flow, training mode'], ['Water levels', 'Marked on the glass, I to V'], ['Used for', 'Rehab, recovery and fitness training']],
      use: ['Rehab centres', 'Hospitals', 'Sports teams'],
      img: ['HYDROZEN underwater treadmill with its screen and handrails', 'The water level marks on the glass of HYDROZEN']
    }
  ]],
  ['Oxygen', [
    {
      slug: 'oxyzen', name: 'OXYZEN HBOT', kind: 'Hyperbaric oxygen chamber',
      line: 'For one, two or eight people.',
      text: 'The person breathes pure oxygen inside a sealed chamber at two or three times normal air pressure. OXYZEN comes in three sizes, each run from one control panel.',
      good: ['Three sizes: Uno, Duo and Octa', 'Pressure, oxygen flow and time controlled from one panel', 'Live pressure monitoring and automatic alerts', 'No electronics inside the chamber', 'Fire extinguisher and manual backup built in'],
      spec: [['Uno', '1 person, needs 2,200 × 2,000 mm'], ['Duo', '2 people, needs 2,200 × 3,000 mm'], ['Octa', '8 people, needs 2,500 × 7,000 mm'], ['Pressure', '2 or 3 ATA'], ['Door', 'Rotating'], ['Monitoring', 'Pressure, alerts, reminders, remote view']],
      use: ['Hospitals', 'Specialist centres'],
      note: 'Hyperbaric oxygen is given only on a doctor’s advice and by trained staff.',
      img: ['OXYZEN hyperbaric chamber in white with round windows', 'The OXYZEN control panel on its stand']
    }
  ]],
  ['Compression', [
    {
      slug: 'mini-press-960', name: 'Mini Press 960', kind: '12-chamber compression pump',
      line: 'Gentle pressure that travels along the arm or leg.',
      text: 'Twelve air chambers in a sleeve fill one after another, so the pressure moves along the limb. The user sets the time and the pressure.',
      good: ['Simple enough to use at home', 'Sleeves for the arm, leg, or the whole lower body', 'Pressure adjusts from 20 to 80 mmHg', 'Works on different mains voltages'],
      spec: [['Chambers', '12, filled in sequence'], ['Pressure', '20 to 80 mmHg'], ['Time', 'Set by the user'], ['Garments', 'Comfysleeve leg sleeve, FL leg sleeve, Comfysleeve 1-75, Lympha Jacket, Lympha Pants, Lympha Pants XL']],
      use: ['Clinics', 'Hospitals', 'Home use'],
      note: 'Compression should be advised by a clinician, who sets the first pressure and time.',
      img: [room('A person resting in an armchair with a Mini Press sleeve on one arm'), room('Mini Press leg sleeves in use while reading on a sofa'), room('A Mini Press garment covering both legs and the lower body')]
    }
  ]],
  ['Manual therapy', [
    {
      slug: 'prothera-table', name: 'Prothera table', kind: 'Manipulation table',
      line: 'Moves with the therapist, from neck to lower back.',
      text: 'A treatment table with separate moving sections for the neck, upper back and lower back. Height and tilt are electric, and firm locks hold each section where the therapist wants it.',
      good: ['Separate sections for neck, upper back and lower back', 'Electric height and tilt', 'Drop function', 'Arm rests adjust in height and move sideways', 'Safety edge stops the table if it is touched'],
      spec: [['Adjustment', 'Electric height and tilt'], ['Drop', 'Traction drop'], ['Arm rests', 'Stepless height, sideways movement, or fitted as side supports'], ['Locks', 'Front and back total lock supports'], ['Surface', 'Easy-care upholstery'], ['Colour', 'Carbon']],
      use: ['Physiotherapy clinics', 'Manual therapy', 'Chiropractic practice'],
      at: 'spine',
      img: [room('A therapist working on a person’s back on the Prothera table'), 'Prothera table lying flat', 'Prothera table raised', 'Prothera table with one end section tilted']
    }
  ]]
];
