export interface DeviceInfo {
  slug: string;
  name: string;
  brand: string;
  category: string;
  speakerType: string;
  optimalFreq: number;
  waterRating: string;
  ejectTips: string;
}

export function getDeviceSpecificGuidance(device: DeviceInfo): {
  heading: string;
  overview: string;
  architectureDetails: string;
  drainageSteps: string[];
  precautions: string[];
} {
  const isApple = device.brand === 'Apple';
  const isSamsung = device.brand === 'Samsung';
  const isGoogle = device.brand === 'Google';
  const isXiaomi = device.brand === 'Xiaomi' || device.brand === 'POCO';
  const isEarbuds = device.category.toLowerCase().includes('earbud') || device.slug.includes('airpods') || device.slug.includes('buds') || device.slug.includes('wf-1000xm');
  const isWatch = device.category.toLowerCase().includes('watch') || device.slug.includes('watch');
  const isFoldable = device.slug.includes('fold') || device.slug.includes('flip') || device.slug.includes('open') || device.slug.includes('razr');
  const isUltra = device.slug.includes('ultra') || device.slug.includes('pro-max');
  const isTablet = device.category.toLowerCase().includes('tablet') || device.slug.includes('ipad') || device.slug.includes('tab');

  // 1. Earbuds Architecture & Guidance
  if (isEarbuds) {
    return {
      heading: `Acoustic Mesh & Nozzle Drainage Protocol for ${device.name}`,
      overview: `${device.name} features miniaturized ${device.speakerType} micro-drivers protected by ultra-fine hydrophobic mesh membranes. When exposed to sweat, rain, or submerged in liquid, moisture becomes trapped by capillary action across the acoustic sound nozzles and outer microphone grilles.`,
      architectureDetails: `Because earbud sound chambers measure only a few millimeters across, standard low-frequency smartphone tones (like 165Hz) cannot generate sufficient mechanical excursion. The calibrated ${device.optimalFreq}Hz frequency is specifically tuned to oscillate the miniature diaphragms in ${device.name}, creating rapid micro-vibrations that loosen liquid meniscus films without fatiguing the delicate voice coils.`,
      drainageSteps: [
        `Remove any silicone or foam ear tips immediately to inspect the underlying metal nozzle mesh.`,
        `Thoroughly dry the exterior casing and gold charging contacts using a lint-free microfiber cloth.`,
        `Place both ${device.name} units on a dry paper towel with the speaker nozzle openings facing straight down.`,
        `Play the ${device.optimalFreq}Hz tone for 2–3 consecutive cycles at full volume, allowing sound pressure to push droplets out onto the towel.`,
        `Allow at least 1–2 hours of open-air drying before placing earbuds back into the charging case to prevent short-circuiting internal case battery rails.`
      ],
      precautions: [
        `Never insert wet earbuds into their charging case; moisture on the stem contacts can trigger galvanic corrosion.`,
        `Do not use compressed air or cotton swabs directly against the nozzle mesh, which can tear the membrane.`,
        `If exposed to sweat, pool chlorine, or salt water, wipe the outer grille with a slightly damp freshwater cloth before acoustic drying.`
      ]
    };
  }

  // 2. Smartwatch Architecture & Guidance
  if (isWatch) {
    return {
      heading: `Chassis Vent & Cavity Drainage Protocol for ${device.name}`,
      overview: `${device.name} is engineered with ${device.waterRating} water resistance, designed to withstand swimming and workouts. However, when submerged, liquid enters the side acoustic speaker cavity and mic relief ports, muffling audio notifications and voice calls until expelled.`,
      architectureDetails: `${device.name} utilizes an acoustic chamber with micro-apertures located along the watch chassis. Running the ${device.optimalFreq}Hz tone creates resonant pressure pulses inside the internal chamber, actively displacing standing water droplets out through the side speaker vents.`,
      drainageSteps: [
        `Remove the watch from your wrist and unfasten the strap to allow unobstructed access to side ports.`,
        `Gently shake the watch with the speaker grille edge facing downward over a towel.`,
        `Play the ${device.optimalFreq}Hz ejection sound at 100% volume while holding the device with ports angled down.`,
        `Rotate and gently press any physical crown or buttons to dislodge liquid trapped beneath the seals.`,
        `Wipe the expelled water droplets and allow the watch to air-dry for 15 minutes before placing it on its magnetic charger.`
      ],
      precautions: [
        `Do not charge ${device.name} while moisture is visible on the rear sensor array or charging pads.`,
        `Rinse with fresh tap water if exposed to salt water or chlorinated pool water before running the tone.`
      ]
    };
  }

  // 3. Foldable Phones Guidance (Z Fold, Z Flip, Pixel Fold, Razr)
  if (isFoldable) {
    return {
      heading: `Dual-Chassis & Hinge Acoustic Drainage for ${device.name}`,
      overview: `${device.name} features an advanced folding form-factor with ${device.speakerType}. Water ingress requires specialized care because liquid can settle across both the top and bottom chassis enclosures as well as along the mechanical hinge sweeper mechanisms.`,
      architectureDetails: `With ${device.waterRating} resistance, ${device.name} incorporates dual independent speaker enclosures. Playing the ${device.optimalFreq}Hz acoustic wave produces synchronized sound displacement across both halves of the device, helping eject water from both the top earpiece and bottom primary speaker grilles simultaneously.`,
      drainageSteps: [
        `Open ${device.name} to a 90° half-folded angle to allow moisture to drain from the hinge channels.`,
        `Stand the device vertically on a dry microfiber cloth with the primary speaker port pointed downward.`,
        `Set media volume to 100% and trigger the ${device.optimalFreq}Hz water ejector for 2 to 3 full 60-second cycles.`,
        `Flip the device 180° so the top earpiece speaker faces downward, and repeat the acoustic ejection cycle.`,
        `Leave the device partially open in a well-ventilated space with cool airflow to complete drying.`
      ],
      precautions: [
        `Do not vigorously flex or rapidly open/close the hinge while liquid is present to avoid pushing water past the hinge sweepers.`,
        `Never use heat guns, hair dryers, or compressed air around flexible screen bezels.`,
        `Ensure USB-C port is completely dry before connecting wired chargers.`
      ]
    };
  }

  // 4. Tablets (iPad, Galaxy Tab)
  if (isTablet) {
    return {
      heading: `Multi-Driver Quad Speaker Drainage for ${device.name}`,
      overview: `${device.name} is equipped with a high-output ${device.speakerType} system distributed across the top and bottom (or left and right) perimeter rails. Large acoustic chambers require thorough drainage along all four corner ports.`,
      architectureDetails: `Because ${device.name} features expansive internal speaker chambers, playing the calibrated ${device.optimalFreq}Hz waveform excites the internal air column, creating high acoustic velocity that pushes water films off the wide multi-hole grilles.`,
      drainageSteps: [
        `Remove any keyboard folio, magnetic case, or cover that covers perimeter speaker grilles.`,
        `Stand ${device.name} on its side with one set of speaker grilles facing down over a towel and run the ${device.optimalFreq}Hz tone.`,
        `Rotate the tablet 180° to orient the opposite speaker grilles downward, and run another cleaning cycle.`,
        `Wipe moisture from the USB-C port and perimeter seams with a dry microfiber cloth.`
      ],
      precautions: [
        `Do not connect USB-C accessories, Apple Pencil / S-Pen magnetic chargers, or docks until ports are completely dry.`
      ]
    };
  }

  // 5. Samsung Galaxy Ultra (with S-Pen) & S-Series
  if (isSamsung && isUltra) {
    return {
      heading: `Acoustic Port & S-Pen Silo Drainage Protocol for ${device.name}`,
      overview: `${device.name} features a flagship ${device.speakerType} system alongside an integrated S-Pen stylus compartment. When water contacts the device, liquid enters both the bottom USB-C/speaker cluster, the top earpiece slit, and the open S-Pen silo.`,
      architectureDetails: `The device is rated for ${device.waterRating}. To restore full AKG/Dolby Atmos audio clarity, the ${device.optimalFreq}Hz acoustic waveform drives the bottom primary micro-transducer and top earpiece driver simultaneously, breaking surface tension across the precision-machined speaker holes.`,
      drainageSteps: [
        `Eject and remove the S-Pen stylus completely to allow air to circulate through the silo channel, and wipe the stylus dry.`,
        `Hold ${device.name} vertically over a paper towel with the bottom speaker port and USB-C port facing straight down.`,
        `Set media volume to 100% and run 2–3 consecutive 60-second cycles of the ${device.optimalFreq}Hz tone.`,
        `If the 'Moisture Detected in USB Port' notification appears, prop the phone upright in front of a cool fan for 30–60 minutes.`
      ],
      precautions: [
        `Do not re-insert a wet S-Pen into the silo cavity until both the pen and silo have air-dried.`,
        `Never charge via cable while the moisture warning icon is illuminated; use Qi wireless charging if emergency power is needed.`
      ]
    };
  }

  // 6. Apple iPhone Pro / Max / Base Models
  if (isApple) {
    return {
      heading: `Stereo Speaker & Earpiece Drainage Protocol for ${device.name}`,
      overview: `${device.name} is engineered with Apple's ${device.speakerType} architecture, featuring a bottom-firing acoustic chamber beside the charging port and a precision micro-slit earpiece integrated into the top display bezel.`,
      architectureDetails: `Rated at ${device.waterRating}, ${device.name} relies on fine hydrophobic acoustic meshes. When water enters, surface tension causes droplets to lodge in the laser-drilled bottom speaker holes. The calibrated ${device.optimalFreq}Hz tone generates targeted sound pressure waves that oscillate the speaker cone, dislodging moisture from the bottom grille and top earpiece slit.`,
      drainageSteps: [
        `Remove any protective case or bumper that covers the bottom speaker grilles or top bezel slit.`,
        `Hold ${device.name} vertically with the bottom speaker ports facing down and tap gently against your open palm.`,
        `Play the ${device.optimalFreq}Hz water eject tone at 100% volume for 2 to 3 full cycles.`,
        `Wipe expelled liquid with a dry lint-free cloth, then invert the phone to allow the top earpiece to drain.`,
        `If the 'Liquid Detected in Lightning/USB-C Connector' alert appears, allow 30–60 minutes of natural airflow before charging.`
      ],
      precautions: [
        `Never use compressed air or insert paper towels/pins into the speaker holes or charging connector.`,
        `Do not use heat sources (hair dryers or radiators) which can degrade the IP68 adhesive water seals.`
      ]
    };
  }

  // 7. Google Pixel Models
  if (isGoogle) {
    return {
      heading: `Stereo Acoustic Mesh Drainage for ${device.name}`,
      overview: `${device.name} features an advanced ${device.speakerType} system with ${device.waterRating} ingress protection. Trapped liquid in the bottom acoustic ports or top glass earpiece seam can cause muffled speech and distorted speakerphone playback.`,
      architectureDetails: `The ${device.optimalFreq}Hz frequency wave is optimized for the impedance characteristics of Google's stereo speaker enclosures, creating rhythmic pressure bursts that push trapped water droplets off the internal hydrophobic barrier onto the exterior surface.`,
      drainageSteps: [
        `Remove the phone case and wipe all exterior moisture with a clean microfiber towel.`,
        `Stand ${device.name} upright with bottom speaker vents pointed downward toward an absorbent paper towel.`,
        `Play the ${device.optimalFreq}Hz sound at maximum media volume for 2–3 cycles.`,
        `Check audio clarity using our sound sweep diagnostic tool once the cleaning cycle completes.`
      ],
      precautions: [
        `Do not plug in USB-C fast chargers until the port has thoroughly air-dried.`,
        `Avoid inserting sharp objects into the bottom speaker slots.`
      ]
    };
  }

  // 8. Xiaomi / Redmi / POCO Models
  if (isXiaomi) {
    return {
      heading: `Dual-Symmetrical Speaker Drainage for ${device.name}`,
      overview: `${device.name} incorporates a high-amplitude ${device.speakerType} configuration with dedicated top and bottom acoustic cutouts. When exposed to water or high humidity, liquid can pool across both speaker chambers.`,
      architectureDetails: `Our calibrated ${device.optimalFreq}Hz tone complements the hardware excursion profile of ${device.name}, generating strong air displacement that helps break water meniscus tension across both top and bottom speaker ports.`,
      drainageSteps: [
        `Wipe down the phone exterior and remove cases or port plugs.`,
        `Hold the phone vertically with bottom ports down and run the 60-second 165Hz tone at maximum volume.`,
        `Invert the phone so top speaker grilles face downward, and run a second 60-second cycle.`,
        `Allow the device to rest in a dry, well-ventilated area for 30 minutes to complete evaporation.`
      ],
      precautions: [
        `Avoid high heat or oven drying.`,
        `Ensure charging port is completely free of moisture before connecting high-wattage fast chargers.`
      ]
    };
  }

  // 9. Default Comprehensive Guidance for All Other Smartphones
  return {
    heading: `Acoustic Speaker Drainage Protocol for ${device.name}`,
    overview: `${device.name} utilizes a ${device.speakerType} system rated at ${device.waterRating}. When liquid enters the external speaker grilles, surface tension traps droplets across the micro-mesh, muffling audio output and speakerphone clarity.`,
    architectureDetails: `Playing our calibrated ${device.optimalFreq}Hz acoustic tone drives rapid oscillations in the speaker diaphragm. The resulting air pressure pulses behind the grille are designed to help break the surface tension of trapped liquid, assisting gravity in expelling moisture outward.`,
    drainageSteps: [
      `Wipe all exterior moisture from the ${device.name} chassis with a clean, dry lint-free cloth.`,
      `Stand the phone upright with the speaker ports facing downward over a dry paper towel.`,
      `Turn the device volume to 100% and play the ${device.optimalFreq}Hz water eject tone for 2 to 3 full cycles.`,
      `Gently wipe away any expelled water droplets that emerge onto the outer speaker grille.`,
      `Allow the phone to sit in a well-ventilated room with cool airflow for 30–60 minutes before connecting a charger.`
    ],
    precautions: [
      `Do not use uncooked rice, hair dryers, or compressed air cans.`,
      `If the device was submerged in salt water or sticky liquids, wipe the grille with a slightly damp freshwater cloth before acoustic drying.`,
      `If audio distortion persists after thorough drying, have the hardware inspected by a qualified technician.`
    ]
  };
}
