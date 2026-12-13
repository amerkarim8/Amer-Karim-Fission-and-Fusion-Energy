# Amer Karim — Fission and Fusion Energy (طاقة الانشطار والاندماج)

An Arabic nuclear-physics page: how much energy a gram of uranium-235 gives when it fissions, what a power reactor burns to deliver its megawatts, and what fusion of deuterium with tritium would give per kilogram. Binding Energy covers the mass defect and the binding energy per nucleon; the energy a reactor actually gets out of its fuel, and the comparison between the two reactions, was the gap.

Live page: https://amerkarim8.github.io/Amer-Karim-Fission-and-Fusion-Energy/

## What it does

**Card 1 — energy from a mass of uranium-235.** With `E_f` the energy of one fission event,

    number of nuclei N = (m / 235) × N_A        total energy = N × E_f

The page reports N, the energy of one event in joules, the total in MJ and in kWh, the mass that actually became energy (`Δm = E / c²`) and the energy per kilogram. The default 200 MeV on 1 g gives about 82 115 MJ, which is 22 810 kWh, with a little under a milligram turned into energy.

**Card 2 — a reactor's fuel bill.** A station delivering P megawatts electrically at efficiency η draws thermal power `P / η`. Each fission gives `E_f` joules, so

    fissions per second = thermal power / E_f
    mass per day = fissions per second × 86400 / N_A × 235 g

The page reports the thermal power, the fissions per second, the fuel per day and per year, and the mass converted to energy per day. The default 1000 MW at 33 % gives about 3 030 MW thermal, 3.19 kg of uranium-235 a day, and 2.9 g a day turned into energy.

**Card 3 — deuterium and tritium.** A D–T pair (5 u together) releasing 17.6 MeV gives

    energy per kilogram = E_f / (5 u)

The page reports the number of fusion events in the given mass, the total energy, the energy per kilogram, the mass converted, and how many times the energy per kilogram of uranium fission that is (about 4.1 times). The fission reference is fixed at 200 MeV per event inside the library, so the page carries no constants of its own.

## Refusals (all in Arabic)

- An energy per event of zero or less, or a fuel mass of zero or less, in either reaction card.
- A reactor power of zero or less, an efficiency outside the range above zero to 100 %, or a non-positive fission energy.
- Anything that is not a number, including a blank field.

## Limits

- Uranium-235 is taken as 235 g/mol and a D–T pair as 5 g/mol; the page does not subtract the electron masses or use exact isotopic masses.
- The energy per event is an input, not derived from a mass defect: this page converts an energy into a fuel mass, it does not compute binding energies. That is what Binding Energy does.
- The reactor card assumes every fission is caused by a uranium-235 nucleus and ignores enrichment, conversion losses and the plutonium bred from uranium-238.
- The D–T mixture is assumed to hold equal numbers of deuterium and tritium nuclei; a real mixture with another ratio would need the mole counts given separately.
- The fusion card reports the energy released, not the conditions needed to make it happen: no plasma temperature, no Lawson criterion, no ignition.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
