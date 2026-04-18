// Parse PDF content and generate updated zone mappings
const pdfContent = `
Zone 1Zone 2Zone 3Zone 4Zone 5Zone 6Zone 7
600 019
600 051
600 057
600 060
600 068
600 081
600 103
600 001
600 003
600 007
600 010
600 011
600 012
600 013
600 021
600 023
600 030
600 037
600 038
600 039
600 040
600 049
600 050
600 016
600 026
600 056
600 069
600 074
600 075
600 078
600 083
600 087
600 089
600 092
600 093
600 107
600 116
600 122
600 002
600 004
600 005
600 006
600 008
600 009
600 014
600 015
600 017
600 018
600 020
600 022
600 024
600 025
600 028
600 031
600 043
600 044
600 045
600 046
600 047
600 059
600 061
600 064
600 070
600 073
600 117
600 126
600 129
600 041
600 042
600 091
600 096
600 097
600 100
600 115
600 119
600 130
600 131
600 053
600 054
600 058
600 062
600 066
600 071
600 077
600 095
600 125

Zone 1Zone 2Zone 3Zone 4Zone 5Zone 6Zone 7
600 076
600 082
600 084
600 099
600 101
600 102
600 104
600 110
600 118
600 128600 032
600 033
600 034
600 035
600 036
600 085
600 086
600 088
600 090
600 094
600 106
600 133
`;

function parseZones(content) {
  const zones = {};
  let currentZone = null;
  
  // Split by line and process
  const lines = content.split('\n');
  for (const line of lines) {
    // Detect zone headers
    if (line.startsWith('Zone ')) {
      const zoneMatch = line.match(/Zone (\d+)/);
      if (zoneMatch) {
        currentZone = `zone${zoneMatch[1]}`;
        zones[currentZone] = zones[currentZone] || [];
      }
      continue;
    }
    
    // Process pincode lines
    const pincode = line.replace(/\s/g, '');
    if (pincode.match(/^\d{6}$/) && currentZone) {
      zones[currentZone].push(pincode);
    }
  }
  
  return zones;
}

const updatedZones = parseZones(pdfContent);
console.log(JSON.stringify(updatedZones, null, 2));