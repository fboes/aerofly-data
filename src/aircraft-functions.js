// @ts-check

/**
 * Names of liveries which do not have an ICAO code
 * @param {import("@fboes/aerofly-aircraft-parser").AeroflyAircraft[]} aeroflyAircraft
 * @returns {Set<string>}
 */
export function findLiveriesMissingIcaoCode(aeroflyAircraft) {
  const missingLiveries = new Set();

  aeroflyAircraft.forEach((a) => {
    a.liveries.filter((l) => l.icaoCode === undefined).forEach((l) => missingLiveries.add(l.name));
  });

  return missingLiveries;
}

/**
 *
 * @param {import("@fboes/aerofly-aircraft-parser").AeroflyAircraft[]} sortedAircraft
 * @returns {string}
 */
export function getSelectOptions(sortedAircraft) {
  const selectContent = sortedAircraft
    .map((aircraft) => {
      return `  <option value="${aircraft.aeroflyCode}">${aircraft.nameFull}</option>`;
    })
    .join("\n");

  return `\
<select id="aircraft-select">
${selectContent}
</select>
`;
}

/**
 *
 * @param {import("@fboes/aerofly-aircraft-parser").AeroflyAircraft[]} sortedAircraft
 * @returns {string}
 */
export function getSelectOptgroupOptions(sortedAircraft) {
  /**
   * @type {{
   *   [key: string]: {
   *     label: string,
   *     options: { value: string; label: string }[]
   *   }
   * }}
   */
  const options = {
    airliner: {
      label: "Airliner",
      options: [],
    },
    helicopter: {
      label: "Helicopters",
      options: [],
    },
    general_aviation: {
      label: "General Aviation",
      options: [],
    },
    historical: {
      label: "Historical Aircraft",
      options: [],
    },
    military: {
      label: "Military Aircraft",
      options: [],
    },
    aerobatic: {
      label: "Aerobatic aircraft",
      options: [],
    },
    glider: {
      label: "Gliders",
      options: [],
    },
  };

  for (const aircraft of sortedAircraft) {
    const o = {
      value: aircraft.aeroflyCode,
      label: aircraft.nameFull,
    };

    if (aircraft.tags.includes("historical")) {
      options.historical.options.push(o);
    } else if (aircraft.tags.includes("airliner")) {
      options.airliner.options.push(o);
    } else if (aircraft.tags.includes("helicopter")) {
      options.helicopter.options.push(o);
    } else if (aircraft.tags.includes("military")) {
      options.military.options.push(o);
    } else if (aircraft.tags.includes("glider")) {
      options.glider.options.push(o);
    } else if (aircraft.tags.includes("aerobatic")) {
      options.aerobatic.options.push(o);
    } else {
      options.general_aviation.options.push(o);
    }
  }

  let html = "";
  for (const optgroup of [
    options.airliner,
    options.general_aviation,
    options.military,
    options.historical,
    options.helicopter,
    options.aerobatic,
    options.glider,
  ]) {
    if (optgroup.options.length === 0) {
      continue;
    }
    html += `  <optgroup label="${optgroup.label}">` + "\n";
    for (const option of optgroup.options) {
      html += `    <option value="${option.value}">${option.label}</option>` + "\n";
    }
    html += "  </optgroup>\n";
  }

  return `\
<select id="aircraft-select-optgroup">
${html}\
</select>
`;
}

/**
 *
 * @param {import("@fboes/aerofly-aircraft-parser").AeroflyAircraft[]} sortedAircraft
 * @returns {string}
 */
export function getSelectLiveryOptgroupOptions(sortedAircraft) {
  let html = "";
  for (const aircraft of sortedAircraft) {
    if (aircraft.liveries.length === 0) {
      continue;
    }
    html += `  <optgroup label="${aircraft.nameFull}" data-value="${aircraft.aeroflyCode}">` + "\n";
    for (const livery of aircraft.liveries) {
      html += `    <option value="${aircraft.aeroflyCode}|${livery.aeroflyCode}">${livery.name}</option>` + "\n";
    }
    html += "  </optgroup>\n";
  }

  return `\
<select id="aircraft-livery-select-optgroup">
${html}\
</select>
`;
}
