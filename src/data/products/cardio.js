import { room } from './room.js';

export default [
  ['Exercise testing', [
    {
      slug: 'btl-cpet', name: 'BTL CPET', kind: 'Cardiopulmonary exercise test', brand: 'BTL',
      line: 'Heart and breathing, side by side, while the person moves.',
      text: 'CPET measures breath and heart rhythm while a person cycles or walks, to show how the body copes with effort. BTL shows the ECG and the breathing data together on two upright screens.',
      good: ['ECG and breathing data in view at the same time', 'The flow meter has no moving parts and adds little resistance', 'A wizard guides calibration step by step', 'Ready-made test protocols', 'Swivel arm keeps the hose out of the way'],
      spec: [['Measures', 'VO₂ max, oxygen and carbon dioxide, ECG'], ['Also does', 'Indirect calorimetry for planning diet'], ['Works with', 'Exercise bike or treadmill'], ['Used for', 'Exercise tolerance, checks before and after surgery, rehab progress, athlete training']],
      use: ['Cardiac rehab', 'Pulmonary departments', 'Sports science'],
      img: ['A BTL exercise test on a bike, with a therapist watching the screens', 'BTL CPET with a treadmill']
    },
    {
      slug: 'biopt-cpet', name: 'BioPT CPET', kind: 'Modular exercise test system', brand: 'BioPT',
      line: 'Begin with gas exchange. Add a bike or treadmill later.',
      text: 'A modular exercise test system made in India. It starts with breath-by-breath gas measurement and can grow to control a bike or treadmill and add wireless ECG.',
      good: ['Buy what you need now and expand later', 'Oxygen, carbon dioxide, flow and volume in one system', 'Results can be shared over your network', 'Also measures standard lung function values'],
      spec: [['Flow sensor', 'Turbine, ±16 l/s, 6 ml resolution'], ['Volume', '0 to 20 l, accuracy 2% or 15 ml'], ['Oxygen', 'Electrochemical, 1 to 100%, accuracy 0.1%, 100 ms'], ['Carbon dioxide', 'NDIR, 1 to 20%, accuracy 0.1%, 20 ms'], ['Method', 'Mixing chamber and beat to beat'], ['Lung function', 'FVC, SVC, MVV, tidal volume, peak flow'], ['Exercise values', 'VO₂, VCO₂, RER'], ['Working temperature', '15 to 50 °C'], ['Optional', 'Treadmill, ergometer, wireless ECG']],
      use: ['Hospitals', 'Cardiac rehab', 'Research'],
      img: ['A person cycling with a mask during a BioPT exercise test']
    }
  ]],
  ['Lung function', [
    {
      slug: 'btl-spiro', name: 'BTL Spiro', kind: 'Computer spirometer', brand: 'BTL',
      line: 'Turns a computer into a spirometer.',
      text: 'A hand-held sensor and BTL software measure how much air a person can breathe in and out, and how fast. The software compares the result with the expected values for age, sex and height.',
      good: ['Reusable sensors and mouthpieces keep running costs down', 'FVC, SVC and MVV tests to ATS/ERS standards', 'Automatic interpretation against the norm you choose', 'Suits all ages'],
      spec: [['Tests', 'FVC, SVC, MVV'], ['Standards', 'Designed to ATS/ERS'], ['Interpretation', 'ATS, BTS, Enright and GOLD'], ['Works with', 'A computer running BTL CardioPoint']],
      use: ['Hospitals', 'Chest clinics', 'Health checks'],
      img: ['BTL Spiro sensor in front of a monitor showing results', room('A clinician using BTL Spiro on a laptop')]
    },
    {
      slug: 'spirotech-plus', name: 'SpiroTech+', kind: 'Stand-alone spirometer', brand: 'Clarity Medical',
      line: 'Screen, battery and printer in one box.',
      text: 'SpiroTech+ measures how much air the lungs breathe in and out. It needs no computer: the screen, battery, memory and printer are all inside.',
      good: ['Works without a computer', 'Prints the result on the spot', 'Changes between mains and battery by itself', 'Large memory'],
      spec: [['Tests', 'FVC, SVC, MVV'], ['Printer', 'Built-in thermal'], ['Power', 'Mains and built-in battery'], ['Made in', 'India']],
      use: ['Clinics', 'Hospitals', 'Health camps'],
      img: ['SpiroTech+ unit with its built-in screen and printer', 'The SpiroTech+ mouthpiece sensor']
    },
    {
      slug: 'spirotech', name: 'SpiroTech', kind: 'Laptop spirometer', brand: 'Clarity Medical',
      line: 'Plugs into a laptop. Needs no other power.',
      text: 'A portable spirometer that works with a laptop and takes all its power from the USB port. Easy to carry between rooms or on visits.',
      good: ['Powered by USB alone', 'Results on a full-size laptop screen', 'Fits in a bag'],
      spec: [['Works with', 'Laptop computer'], ['Power', 'USB'], ['Made in', 'India']],
      use: ['Clinics', 'Home visits', 'Health camps'],
      img: ['SpiroTech sensor connected to a laptop']
    }
  ]],
  ['Airway clearance', [
    {
      slug: 'g5-therassist', name: 'G5 Therassist', kind: 'Chest percussion therapy',
      line: 'A steady beat that helps loosen mucus.',
      text: 'The therapist holds the applicator against the chest or back. Part of each stroke works to loosen mucus and part helps move it towards the airway, in the direction the therapist chooses.',
      good: ['Directional stroke the therapist can steer', 'Less tiring than percussion by hand', 'Digital countdown timer', 'Rolls to the bedside on its stand'],
      spec: [['Speed', '10 to 60 cycles a second'], ['Motor', '1/17 horsepower'], ['Unit size', '7.5 × 13 × 14 in (19 × 33 × 36 cm)'], ['On its stand', '44 × 21 × 21 in (112 × 53 × 53 cm)'], ['Weight', '15.75 lb (7.1 kg)'], ['Included', 'Respiratory therapy package']],
      use: ['Hospitals', 'Chest physiotherapy', 'Pulmonary departments'],
      img: ['G5 Therassist on its wheeled stand']
    }
  ]]
];
