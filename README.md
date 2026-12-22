<p align="center">
  <a href="https://healtec.vercel.app"><img src="brand/healtec-logo-on-white.png" alt="HealTec Healthcare" width="380"></a>
</p>

<h3 align="center">Rehabilitation equipment, from head to foot.</h3>

<p align="center">
  The website of HealTec Healthcare, Chennai, a supplier of physiotherapy and rehabilitation equipment<br>
  for hospitals, clinics and therapy centres across Tamil Nadu and Karnataka.
</p>

<p align="center">
  <a href="https://healtec.vercel.app"><b>Open the website</b></a> &nbsp;|&nbsp;
  <a href="https://healtec.vercel.app/products/">See all 115 products</a> &nbsp;|&nbsp;
  <a href="https://wa.me/919840915905">WhatsApp</a>
</p>

![The first screen: a person of light walking in a support frame, beside the seven product groups](docs/landing.webp)

## One story, told by scrolling

A person made of points of light acts out what each kind of equipment is for. Green light marks the part of the body it works on.

| | |
|---|---|
| ![Pain management](docs/pain.webp) | ![Cardio pulmonary rehab](docs/cardio.webp) |
| **Pain management:** on the treatment table | **Cardio pulmonary rehab:** heart and lungs measured |
| ![Fitness and exercise therapy](docs/fitness.webp) | ![Assessment](docs/assessment.webp) |
| **Fitness and exercise therapy:** on a rehab treadmill | **Assessment:** every step measured |

## The equipment

![Twelve of the products, from a magnetic stimulator to a posture scanner](docs/equipment.webp)

| Group | Products | Includes |
|---|---:|---|
| [Neuro rehabilitation](https://healtec.vercel.app/products/#neuro) | 35 | Nerve stimulation, walking robots, body-weight support, hand and arm training |
| [Pain management](https://healtec.vercel.app/products/#pain) | 10 | Spine tables, magnetic stimulation, laser, shockwave, cold and compression |
| [Cardio pulmonary rehab](https://healtec.vercel.app/products/#cardio) | 6 | Exercise testing, lung function, airway clearance |
| [Occupational therapies](https://healtec.vercel.app/products/#occupational) | 26 | Interactive light training, activity boards, swings, soft play |
| [Fitness and exercise therapy](https://healtec.vercel.app/products/#fitness) | 22 | Treadmills, bikes, strength, therapy stations |
| [Specialised therapies](https://healtec.vercel.app/products/#specialised) | 5 | Cold, water, oxygen, compression, manual therapy |
| [Assessment](https://healtec.vercel.app/products/#assessment) | 11 | Posture, body composition, strength, walking and balance |

## The pages

| Product list with search | Product page |
|---|---|
| ![Product list](docs/products.webp) | ![Product page of the G Box Plus](docs/product.webp) |

There is no cart and no online ordering. Every product shows its benefits and details, and leads to WhatsApp or a call.

<p align="center"><img src="docs/phone.webp" alt="The first screen on a phone" width="260"></p>

## Good for every visitor

- Works on phones, tablets and large screens
- A pause button stops all movement
- Still scenes for people who ask their device for less motion
- Without 3D support, the same content appears with a still picture

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```bash
git clone https://github.com/sakthilildih/Healtec.git
cd Healtec
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Opens the site for work |
| `npm run check` | Checks the products and their photos |
| `npm run build` | Makes the finished site in `dist/` |

Every push to `main` updates the live site through Vercel.

## Where to change things

| To change | Go to |
|---|---|
| Phone, WhatsApp, email, address | `src/data/site.js` |
| Product groups | `src/data/catalogue.js` |
| Products | `src/data/products/` |
| Product photos | `src/assets/products/` |
| Colours and sizes | `src/styles/global.css` |
| The seven movements | `src/stage/acts.js` |

Built with [Astro](https://astro.build) and [Three.js](https://threejs.org).

## Contact

**HealTec Healthcare**<br>
18/1, Thangavel Nagar, Vajravel Nagar 4th Street, Kolathur, Chennai 600099<br>
Call or WhatsApp: [98409 15905](tel:+919840915905)

<sub>Equipment is for use under the guidance of qualified professionals. Product names, brand names and photos belong to their owners.</sub>
