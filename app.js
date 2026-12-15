(function () {
  'use strict';

  var A = window.Astronomy;
  var TAU = Math.PI * 2;
  var CARD_W = 1080, CARD_H = 1350;
  var SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
  var SANS = 'Inter, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

  var GOLD = '233,194,122';
  var INK = '#f2efe6';
  var MUTED = 'rgba(141,150,171,';
  var LINE = 'rgba(255,255,255,0.08)';

  /* ------------------------------------------------------------------ data */

  var CITIES = [
    ['New Delhi', 'India', 28.6139, 77.2090, 'Asia/Kolkata'],
    ['Mumbai', 'India', 19.0760, 72.8777, 'Asia/Kolkata'],
    ['Bengaluru', 'India', 12.9716, 77.5946, 'Asia/Kolkata'],
    ['Hyderabad', 'India', 17.3850, 78.4867, 'Asia/Kolkata'],
    ['Chennai', 'India', 13.0827, 80.2707, 'Asia/Kolkata'],
    ['Kolkata', 'India', 22.5726, 88.3639, 'Asia/Kolkata'],
    ['Pune', 'India', 18.5204, 73.8567, 'Asia/Kolkata'],
    ['Ahmedabad', 'India', 23.0225, 72.5714, 'Asia/Kolkata'],
    ['Jaipur', 'India', 26.9124, 75.7873, 'Asia/Kolkata'],
    ['Lucknow', 'India', 26.8467, 80.9462, 'Asia/Kolkata'],
    ['Chandigarh', 'India', 30.7333, 76.7794, 'Asia/Kolkata'],
    ['Bhopal', 'India', 23.2599, 77.4126, 'Asia/Kolkata'],
    ['Indore', 'India', 22.7196, 75.8577, 'Asia/Kolkata'],
    ['Nagpur', 'India', 21.1458, 79.0882, 'Asia/Kolkata'],
    ['Patna', 'India', 25.5941, 85.1376, 'Asia/Kolkata'],
    ['Varanasi', 'India', 25.3176, 82.9739, 'Asia/Kolkata'],
    ['Kanpur', 'India', 26.4499, 80.3319, 'Asia/Kolkata'],
    ['Surat', 'India', 21.1702, 72.8311, 'Asia/Kolkata'],
    ['Vadodara', 'India', 22.3072, 73.1812, 'Asia/Kolkata'],
    ['Coimbatore', 'India', 11.0168, 76.9558, 'Asia/Kolkata'],
    ['Kochi', 'India', 9.9312, 76.2673, 'Asia/Kolkata'],
    ['Thiruvananthapuram', 'India', 8.5241, 76.9366, 'Asia/Kolkata'],
    ['Guwahati', 'India', 26.1445, 91.7362, 'Asia/Kolkata'],
    ['Bhubaneswar', 'India', 20.2961, 85.8245, 'Asia/Kolkata'],
    ['Ranchi', 'India', 23.3441, 85.3096, 'Asia/Kolkata'],
    ['Raipur', 'India', 21.2514, 81.6296, 'Asia/Kolkata'],
    ['Dehradun', 'India', 30.3165, 78.0322, 'Asia/Kolkata'],
    ['Shimla', 'India', 31.1048, 77.1734, 'Asia/Kolkata'],
    ['Srinagar', 'India', 34.0837, 74.7973, 'Asia/Kolkata'],
    ['Amritsar', 'India', 31.6340, 74.8723, 'Asia/Kolkata'],
    ['Ludhiana', 'India', 30.9010, 75.8573, 'Asia/Kolkata'],
    ['Agra', 'India', 27.1767, 78.0081, 'Asia/Kolkata'],
    ['Meerut', 'India', 28.9845, 77.7064, 'Asia/Kolkata'],
    ['Nashik', 'India', 19.9975, 73.7898, 'Asia/Kolkata'],
    ['Jodhpur', 'India', 26.2389, 73.0243, 'Asia/Kolkata'],
    ['Udaipur', 'India', 24.5854, 73.7125, 'Asia/Kolkata'],
    ['Rajkot', 'India', 22.3039, 70.8022, 'Asia/Kolkata'],
    ['Madurai', 'India', 9.9252, 78.1198, 'Asia/Kolkata'],
    ['Mysuru', 'India', 12.2958, 76.6394, 'Asia/Kolkata'],
    ['Visakhapatnam', 'India', 17.6868, 83.2185, 'Asia/Kolkata'],
    ['Vijayawada', 'India', 16.5062, 80.6480, 'Asia/Kolkata'],
    ['Jamshedpur', 'India', 22.8046, 86.2029, 'Asia/Kolkata'],
    ['Siliguri', 'India', 26.7271, 88.3953, 'Asia/Kolkata'],
    ['Noida', 'India', 28.5355, 77.3910, 'Asia/Kolkata'],
    ['Gurugram', 'India', 28.4595, 77.0266, 'Asia/Kolkata'],
    ['Faridabad', 'India', 28.4089, 77.3178, 'Asia/Kolkata'],
    ['Panaji, Goa', 'India', 15.4909, 73.8278, 'Asia/Kolkata'],
    ['Kathmandu', 'Nepal', 27.7172, 85.3240, 'Asia/Kathmandu'],
    ['Colombo', 'Sri Lanka', 6.9271, 79.8612, 'Asia/Colombo'],
    ['Dhaka', 'Bangladesh', 23.8103, 90.4125, 'Asia/Dhaka'],
    ['Dubai', 'UAE', 25.2048, 55.2708, 'Asia/Dubai'],
    ['Singapore', 'Singapore', 1.3521, 103.8198, 'Asia/Singapore'],
    ['London', 'UK', 51.5074, -0.1278, 'Europe/London'],
    ['New York', 'USA', 40.7128, -74.0060, 'America/New_York'],
    ['Toronto', 'Canada', 43.6532, -79.3832, 'America/Toronto'],
    ['San Francisco', 'USA', 37.7749, -122.4194, 'America/Los_Angeles'],
    ['Sydney', 'Australia', -33.8688, 151.2093, 'Australia/Sydney'],
    ['Tokyo', 'Japan', 35.6762, 139.6503, 'Asia/Tokyo'],
    ['Berlin', 'Germany', 52.5200, 13.4050, 'Europe/Berlin']
  ];

  var SIGN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var NAK = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
    'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
    'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula',
    'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
    'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];

  var BODY = [
    { key: 'Sun', label: 'Sun', colour: '#ffe7b8', r: 13, glow: 62 },
    { key: 'Moon', label: 'Moon', colour: '#eef3ff', r: 11, glow: 34 },
    { key: 'Mercury', label: 'Mercury', colour: '#d8cfc0', r: 4.2, glow: 12 },
    { key: 'Venus', label: 'Venus', colour: '#f6e4bc', r: 5.4, glow: 16 },
    { key: 'Mars', label: 'Mars', colour: '#e2795e', r: 4.8, glow: 14 },
    { key: 'Jupiter', label: 'Jupiter', colour: '#e8cb92', r: 5.8, glow: 16 },
    { key: 'Saturn', label: 'Saturn', colour: '#dcc48d', r: 5.2, glow: 14 }
  ];

  var ORRERY = [
    ['Mercury', 87.969, 2440, '#c9c1b3'],
    ['Venus', 224.701, 6052, '#f0dcb0'],
    ['Earth', 365.256, 6371, '#8fc3e8'],
    ['Mars', 686.980, 3390, '#d9765b'],
    ['Jupiter', 4332.589, 69911, '#e0bf86'],
    ['Saturn', 10759.22, 58232, '#d2b982'],
    ['Uranus', 30685.4, 25362, '#9fd8d4'],
    ['Neptune', 60189.0, 24622, '#7f9de0']
  ];

  /* ------------------------------------------------------------- time zones */

  function tzOffsetMinutes(tz, date) {
    var dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hour12: false, year: 'numeric', month: '2-digit',
      day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    var parts = dtf.formatToParts(date), o = {};
    for (var i = 0; i < parts.length; i++) o[parts[i].type] = parts[i].value;
    var asUTC = Date.UTC(+o.year, +o.month - 1, +o.day, (+o.hour) % 24, +o.minute, +o.second);
    return Math.round((asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000);
  }

  function localToUtc(y, mo, d, h, mi, tz, fixedOffsetMin) {
    var target = Date.UTC(y, mo - 1, d, h, mi, 0);
    if (tz === null) return new Date(target - fixedOffsetMin * 60000);
    var guess = target - tzOffsetMinutes(tz, new Date(target)) * 60000;
    for (var i = 0; i < 4; i++) {
      var off = tzOffsetMinutes(tz, new Date(guess));
      var next = target - off * 60000;
      if (next === guess) break;
      guess = next;
    }
    return new Date(guess);
  }

  function offsetLabel(minutes) {
    var sign = minutes < 0 ? '-' : '+';
    var m = Math.abs(minutes);
    var hh = Math.floor(m / 60), mm = m % 60;
    return 'UTC' + sign + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  /* ------------------------------------------------------------------ maths */

  function norm360(x) { return ((x % 360) + 360) % 360; }
  function toDeg(r) { return r * 180 / Math.PI; }
  function toRad(d) { return d * Math.PI / 180; }

  function signOf(lon) {
    var s = norm360(lon);
    var idx = Math.floor(s / 30);
    return { name: SIGN[idx], index: idx, deg: s - idx * 30, lon: s };
  }

  /* Lahiri ayanamsa, linear approximation of the standard value
     (23°51'11" at J2000, precessing ~50.29"/yr). Good to about one arcminute
     across 1900-2100, which is well inside a pada. */
  function ayanamsa(jd) {
    var years = (jd - 2451545.0) / 365.25;
    return 23.85306 + 0.0139697 * years;
  }

  function eclipticToHorizon(lonDeg, time, obs, rotECT_EQD) {
    var v = A.VectorFromSphere(new A.Spherical(0, lonDeg, 1), time);
    var eqd = A.RotateVector(rotECT_EQD, v);
    var eq = A.EquatorFromVector(eqd);
    var h = A.Horizon(time, obs, eq.ra, eq.dec, null);
    return h;
  }

  function ascendant(time, obs, rotECT_EQD) {
    // The ascendant is the ecliptic degree rising on the eastern horizon.
    // Walk the ecliptic, bisect every horizon crossing, keep the one on the east.
    var prevLon = null, prevAlt = null;
    for (var lon = 0; lon <= 360; lon += 1) {
      var h = eclipticToHorizon(lon % 360, time, obs, rotECT_EQD);
      var crossed = prevAlt !== null && ((prevAlt < 0 && h.altitude >= 0) ||
        (prevAlt >= 0 && h.altitude < 0));
      if (crossed) {
        var lo = prevLon, hi = lon, mid, hm;
        for (var i = 0; i < 30; i++) {
          mid = (lo + hi) / 2;
          hm = eclipticToHorizon(norm360(mid), time, obs, rotECT_EQD);
          if ((hm.altitude >= 0) === (prevAlt >= 0)) lo = mid; else hi = mid;
        }
        var ascLon = norm360((lo + hi) / 2);
        var test = eclipticToHorizon(ascLon, time, obs, rotECT_EQD);
        if (test.azimuth < 180) return ascLon;
      }
      prevLon = lon; prevAlt = h.altitude;
    }
    return null;
  }

  /* ---------------------------------------------------------------- compute */

  function computeSky(inp) {
    var date = localToUtc(inp.y, inp.mo, inp.d, inp.h, inp.mi, inp.tz, inp.offsetMin);
    var time = A.MakeTime(date);
    var obs = new A.Observer(inp.lat, inp.lon, 0);
    var rotECT_EQD = A.Rotation_ECT_EQD(time);
    var rotEQJ_ECT = A.Rotation_EQJ_ECT(time);

    function eclLon(key) {
      if (key === 'Sun') return norm360(A.SunPosition(time).elon);
      if (key === 'Moon') return norm360(A.EclipticGeoMoon(time).lon);
      var v = A.RotateVector(rotEQJ_ECT, A.GeoVector(key, time, true));
      return norm360(A.Ecliptic(v).elon);
    }

    var jd = date.getTime() / 86400000 + 2440587.5;
    var ayan = ayanamsa(jd);

    var objects = BODY.map(function (b) {
      var lon = eclLon(b.key);
      var eq = A.Equator(b.key, time, obs, true, true);
      var hor = A.Horizon(time, obs, eq.ra, eq.dec, null);
      var sid = norm360(lon - ayan);
      return {
        key: b.key, label: b.label, colour: b.colour, r: b.r, glow: b.glow,
        lon: lon, alt: hor.altitude, az: hor.azimuth,
        sign: signOf(lon), sidSign: signOf(sid), sidLon: sid
      };
    });

    var sun = objects[0], moon = objects[1];

    // phase: elongation of moon east of sun
    var elong = norm360(moon.lon - sun.lon);
    var illum = A.Illumination('Moon', time).phase_fraction;
    var waxing = elong < 180;

    var phaseName;
    if (illum < 0.02) phaseName = 'New moon';
    else if (illum < 0.35) phaseName = waxing ? 'Waxing crescent' : 'Waning crescent';
    else if (illum < 0.65) phaseName = elong < 90 || elong > 270
      ? (waxing ? 'First quarter' : 'Last quarter')
      : (waxing ? 'Waxing gibbous' : 'Waning gibbous');
    else if (illum < 0.98) phaseName = waxing ? 'Waxing gibbous' : 'Waning gibbous';
    else phaseName = 'Full moon';

    var asc = ascendant(time, obs, rotECT_EQD);
    var ascSid = asc === null ? null : norm360(asc - ayan);

    var nakIdx = Math.floor(moon.sidLon / (360 / 27));
    var nakPada = Math.floor((moon.sidLon % (360 / 27)) / (360 / 108)) + 1;

    var above = objects.filter(function (o) {
      return o.alt > 0 && o.key !== 'Sun' && o.key !== 'Moon';
    }).length;

    var localOffset = inp.tz === null ? inp.offsetMin : tzOffsetMinutes(inp.tz, date);

    return {
      date: date, time: time, observer: obs,
      lat: inp.lat, lon: inp.lon,
      place: inp.place,
      dateLine: inp.d + ' ' + MONTH[inp.mo - 1] + ' ' + inp.y + ' · ' +
        (inp.h < 10 ? '0' : '') + inp.h + ':' + (inp.mi < 10 ? '0' : '') + inp.mi,
      shortDate: inp.d + ' ' + MONTH[inp.mo - 1].slice(0, 3) + ' ' + inp.y,
      offsetLabel: offsetLabel(localOffset), offsetMin: localOffset,
      objects: objects, sun: sun, moon: moon,
      illum: illum, waxing: waxing, elong: elong, phaseName: phaseName,
      asc: asc, ascSign: asc === null ? null : signOf(asc),
      ascSidSign: ascSid === null ? null : signOf(ascSid),
      ayanamsa: ayan,
      nakshatra: NAK[nakIdx], pada: nakPada,
      planetsAbove: above,
      scene: null
    };
  }

  /* --------------------------------------------------------------- drawing */

  function spaced(ctx, text, x, y, sp) {
    var i, ch, w = 0;
    for (i = 0; i < text.length; i++) w += ctx.measureText(text[i]).width + sp;
    w -= sp;
    var cx = x - w / 2;
    var prev = ctx.textAlign;
    ctx.textAlign = 'left';
    for (i = 0; i < text.length; i++) {
      ch = text[i];
      ctx.fillText(ch, cx, y);
      cx += ctx.measureText(ch).width + sp;
    }
    ctx.textAlign = prev;
    return w;
  }

  function degStr(d) { return d.toFixed(1) + '°'; }

  function background(ctx) {
    var g = ctx.createLinearGradient(0, 0, 0, CARD_H);
    g.addColorStop(0, '#05070f');
    g.addColorStop(0.42, '#0a1122');
    g.addColorStop(0.72, '#080c18');
    g.addColorStop(1, '#04060c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
  }

  function vignette(ctx) {
    var v = ctx.createRadialGradient(CARD_W / 2, CARD_H * 0.46, CARD_H * 0.24,
      CARD_W / 2, CARD_H * 0.5, CARD_H * 0.8);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.40)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
  }

  var grainPattern = null;
  function grain(ctx) {
    if (!grainPattern) {
      var c = document.createElement('canvas');
      c.width = 160; c.height = 160;
      var g2 = c.getContext('2d');
      var img = g2.createImageData(160, 160);
      for (var i = 0; i < img.data.length; i += 4) {
        var v = 128 + (Math.random() * 70 - 35);
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      g2.putImageData(img, 0, 0);
      grainPattern = ctx.createPattern(c, 'repeat');
    }
    ctx.save();
    ctx.globalAlpha = 0.055;
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = grainPattern;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    ctx.restore();
  }

  function hairline(ctx, y, x0, x1, alpha) {
    var g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, 'rgba(' + GOLD + ',0)');
    g.addColorStop(0.5, 'rgba(' + GOLD + ',' + alpha + ')');
    g.addColorStop(1, 'rgba(' + GOLD + ',0)');
    ctx.fillStyle = g;
    ctx.fillRect(x0, y, x1 - x0, 1);
  }

  function header(ctx, sky, eyebrow) {
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(' + GOLD + ',0.82)';
    ctx.font = '500 15px ' + SANS;
    spaced(ctx, eyebrow, CARD_W / 2, 104, 7.2);

    ctx.fillStyle = INK;
    ctx.font = '300 66px ' + SERIF;
    ctx.textAlign = 'center';
    ctx.fillText(sky.place, CARD_W / 2, 182);

    ctx.fillStyle = MUTED + '0.95)';
    ctx.font = '400 17px ' + SANS;
    spaced(ctx, sky.dateLine, CARD_W / 2, 218, 2.4);

    hairline(ctx, 254, 150, CARD_W - 150, 0.28);
  }

  function project(alt, az, cx, cy, R) {
    var r = (90 - alt) / 90 * R;
    var a = toRad(az);
    return { x: cx + r * Math.sin(a), y: cy - r * Math.cos(a), r: r };
  }

  function drawDome(ctx, sky, cx, cy, R) {
    var aura = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.6);
    aura.addColorStop(0, 'rgba(86,116,200,0.10)');
    aura.addColorStop(1, 'rgba(86,116,200,0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.6, 0, TAU); ctx.fill();

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();

    var sg = ctx.createRadialGradient(cx, cy - R * 0.2, R * 0.04, cx, cy, R);
    sg.addColorStop(0, '#1a2547');
    sg.addColorStop(0.45, '#0e162b');
    sg.addColorStop(1, '#060911');
    ctx.fillStyle = sg;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // twilight along the horizon toward the sun
    var sunAlt = sky.sun.alt;
    if (sunAlt > -20 && sunAlt < 12) {
      var p = project(0, sky.sun.az, cx, cy, R);
      var strength = sunAlt >= 0 ? 0.30 : 0.30 * (1 - Math.abs(sunAlt) / 20);
      var tw = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 0.75);
      tw.addColorStop(0, 'rgba(255,180,110,' + (strength).toFixed(3) + ')');
      tw.addColorStop(0.45, 'rgba(240,150,110,' + (strength * 0.30).toFixed(3) + ')');
      tw.addColorStop(1, 'rgba(200,120,160,0)');
      ctx.fillStyle = tw;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    }

    drawStars(ctx, sky, cx, cy, R);
    drawEcliptic(ctx, sky, cx, cy, R);
    drawBodies(ctx, sky, cx, cy, R);

    ctx.restore();

    // horizon rings
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
    ctx.strokeStyle = 'rgba(' + GOLD + ',0.24)';
    ctx.lineWidth = 1.6; ctx.stroke();

    ctx.beginPath(); ctx.arc(cx, cy, R + 10, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1; ctx.stroke();

    // cardinal marks
    ctx.font = '500 13px ' + SANS;
    ctx.fillStyle = 'rgba(160,170,192,0.85)';
    var card = [['N', 0], ['E', 90], ['S', 180], ['W', 270]];
    for (var i = 0; i < 4; i++) {
      var a = toRad(card[i][1]);
      var ix = cx + (R - 6) * Math.sin(a), iy = cy - (R - 6) * Math.cos(a);
      var ox = cx + (R + 26) * Math.sin(a), oy = cy - (R + 26) * Math.cos(a);
      ctx.beginPath();
      ctx.moveTo(ix, iy);
      ctx.lineTo(cx + (R + 14) * Math.sin(a), cy - (R + 14) * Math.cos(a));
      ctx.strokeStyle = 'rgba(160,170,192,0.35)';
      ctx.lineWidth = 1; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(card[i][0], ox, oy + 1);
    }
    ctx.textBaseline = 'alphabetic';
  }

  function drawStars(ctx, sky, cx, cy, R) {
    var rot = A.Rotation_EQJ_HOR(sky.time, sky.observer);
    var i, j, v, h, alt, az, p, s, t, alpha, rad;

    // constellation lines first, faint
    ctx.strokeStyle = 'rgba(140,168,220,0.105)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (i = 0; i < LINES.length; i++) {
      var seg = LINES[i], started = false;
      for (j = 0; j < seg.length; j++) {
        v = A.VectorFromSphere(new A.Spherical(seg[j][1], norm360(seg[j][0]), 1), sky.time);
        h = A.RotateVector(rot, v);
        alt = toDeg(Math.asin(Math.max(-1, Math.min(1, h.z))));
        if (alt < -1) { started = false; continue; }
        az = norm360(toDeg(Math.atan2(-h.y, h.x)));
        p = project(alt, az, cx, cy, R);
        if (!started) { ctx.moveTo(p.x, p.y); started = true; }
        else ctx.lineTo(p.x, p.y);
      }
    }
    ctx.stroke();

    // stars
    for (i = 0; i < STARS.length; i++) {
      s = STARS[i];
      if (s[2] > 5.0) continue;
      v = A.VectorFromSphere(new A.Spherical(s[1], norm360(s[0]), 1), sky.time);
      h = A.RotateVector(rot, v);
      alt = toDeg(Math.asin(Math.max(-1, Math.min(1, h.z))));
      if (alt < -0.5) continue;
      az = norm360(toDeg(Math.atan2(-h.y, h.x)));
      p = project(alt, az, cx, cy, R);
      t = (5.0 - s[2]) / 5.0;
      rad = 0.4 + Math.pow(t, 1.5) * 2.0;
      alpha = 0.14 + Math.pow(t, 1.9) * 0.80;
      ctx.fillStyle = 'rgba(214,226,255,' + alpha.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, TAU); ctx.fill();
    }
  }

  function drawEcliptic(ctx, sky, cx, cy, R) {
    var rot = A.Rotation_ECT_EQD(sky.time);
    ctx.save();
    ctx.setLineDash([2, 7]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(158,143,224,0.34)';
    ctx.beginPath();
    var started = false;
    for (var lon = 0; lon <= 360; lon += 2) {
      var h = eclipticToHorizon(lon % 360, sky.time, sky.observer, rot);
      if (h.altitude < -1) { started = false; continue; }
      var p = project(h.altitude, h.azimuth, cx, cy, R);
      if (!started) { ctx.moveTo(p.x, p.y); started = true; }
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawMoonDisc(ctx, x, y, R, f, waxing) {
    // dark limb
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU);
    ctx.fillStyle = 'rgba(190,205,235,0.13)';
    ctx.fill();

    var p = Math.acos(Math.max(-1, Math.min(1, 1 - 2 * f)));
    var b = R * Math.abs(Math.cos(p));
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(waxing ? 1 : -1, 1);
    ctx.beginPath();
    ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2, false);
    if (f >= 0.5) ctx.ellipse(0, 0, b, R, 0, Math.PI / 2, 3 * Math.PI / 2, false);
    else ctx.ellipse(0, 0, b, R, 0, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
    ctx.fillStyle = '#eef3ff';
    ctx.fill();
    ctx.restore();
  }

  function drawBodies(ctx, sky, cx, cy, R) {
    var i, o, p;
    var RMAX = R - 18;

    function place(alt, az) {
      var q = project(Math.max(alt, -2), az, cx, cy, R);
      if (q.r > RMAX) {
        var k = RMAX / q.r;
        q.x = cx + (q.x - cx) * k;
        q.y = cy + (q.y - cy) * k;
        q.r = RMAX;
      }
      return q;
    }

    var sun = sky.sun;
    var sp = place(sun.alt, sun.az);
    var below = sun.alt < 0;
    if (sun.alt > -7) {
      var sg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, 78);
      var core = below ? 0.34 : 1;
      sg.addColorStop(0, 'rgba(255,226,170,' + (0.85 * core).toFixed(3) + ')');
      sg.addColorStop(0.25, 'rgba(255,196,120,' + (0.28 * core).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,170,90,0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 78, 0, TAU); ctx.fill();
    }
    if (below) {
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 5.5, 0, TAU);
      ctx.strokeStyle = 'rgba(255,226,170,0.5)';
      ctx.lineWidth = 1; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(sp.x, sp.y, sun.r, 0, TAU);
      ctx.fillStyle = '#fff2d2';
      ctx.fill();
    }

    var moon = sky.moon;
    var mp = place(moon.alt, moon.az);
    if (moon.alt > -2) {
      var mg = ctx.createRadialGradient(mp.x, mp.y, 0, mp.x, mp.y, 46);
      var mgA = 0.10 + 0.34 * sky.illum;
      mg.addColorStop(0, 'rgba(214,228,255,' + mgA.toFixed(3) + ')');
      mg.addColorStop(1, 'rgba(214,228,255,0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(mp.x, mp.y, 46, 0, TAU); ctx.fill();
      drawMoonDisc(ctx, mp.x, mp.y, moon.r, sky.illum, sky.waxing);
    } else {
      ctx.beginPath(); ctx.arc(mp.x, mp.y, 4.5, 0, TAU);
      ctx.strokeStyle = 'rgba(214,228,255,0.42)';
      ctx.lineWidth = 1; ctx.stroke();
    }

    for (i = 2; i < sky.objects.length; i++) {
      o = sky.objects[i];
      p = place(o.alt, o.az);
      var dim = o.alt < 0;
      if (!dim) {
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, o.glow);
        g.addColorStop(0, hexA(o.colour, 0.45));
        g.addColorStop(1, hexA(o.colour, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, o.glow, 0, TAU); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(p.x, p.y, dim ? 2.6 : o.r, 0, TAU);
      ctx.fillStyle = hexA(o.colour, dim ? 0.5 : 1);
      ctx.fill();
    }

    ctx.font = '400 12px ' + SANS;
    ctx.textBaseline = 'middle';
    var labels = sky.objects.map(function (ob) {
      return { o: ob, p: place(ob.alt, ob.az) };
    });
    labels.sort(function (a, b) { return a.p.y - b.p.y; });
    var placed = [];
    for (i = 0; i < labels.length; i++) {
      var L = labels[i];
      var right = L.p.x < cx + R * 0.35;
      var dx = right ? L.o.r + 9 : -(L.o.r + 9);
      var w = ctx.measureText(L.o.label).width;
      var bx = right ? L.p.x + dx : L.p.x + dx - w;
      var by = L.p.y - 7;
      var tries = 0;
      while (tries < 6 && placed.some(function (q) {
        return bx < q.x + q.w + 4 && bx + w + 4 > q.x && by < q.y + q.h + 2 && by + 14 > q.y;
      })) { by += 14; tries++; }
      placed.push({ x: bx, y: by, w: w, h: 12 });
      var tx = L.p.x + dx;
      if (right) tx = Math.min(tx, cx + R - w - 12);
      else tx = Math.max(tx, cx - R + w + 12);
      ctx.textAlign = right ? 'left' : 'right';
      ctx.fillStyle = L.o.alt < 0 ? 'rgba(150,160,182,0.5)' : 'rgba(198,206,222,0.95)';
      ctx.fillText(L.o.label, tx, by + 9);
    }

    if (sky.ascSign) {
      var ah = eclipticToHorizon(sky.asc, sky.time, sky.observer, A.Rotation_ECT_EQD(sky.time));
      var ap = project(0, ah.azimuth, cx, cy, R);
      var ang = Math.atan2(ap.y - cy, ap.x - cx);
      var px = cx + Math.cos(ang) * (R - 11), py = cy + Math.sin(ang) * (R - 11);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, -7); ctx.lineTo(5, 0); ctx.lineTo(0, 7); ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(' + GOLD + ',0.95)';
      ctx.fill();
      ctx.restore();

      var lx = cx + Math.cos(ang) * (R - 44), ly = cy + Math.sin(ang) * (R - 44);
      ctx.font = '500 9px ' + SANS;
      ctx.fillStyle = 'rgba(' + GOLD + ',0.72)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      spaced(ctx, 'ASC', lx, ly, 2.2);
    }

    ctx.textBaseline = 'alphabetic';
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    var r = parseInt(h.substring(0, 2), 16);
    var g = parseInt(h.substring(2, 4), 16);
    var b = parseInt(h.substring(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function factColumn(ctx, x, y, label, sign, sub1, sub2) {
    ctx.textAlign = 'center';
    ctx.font = '500 12px ' + SANS;
    ctx.fillStyle = 'rgba(' + GOLD + ',0.70)';
    spaced(ctx, label, x, y, 4.4);

    ctx.font = '300 44px ' + SERIF;
    ctx.fillStyle = INK;
    ctx.fillText(sign, x, y + 50);

    ctx.font = '400 13px ' + SANS;
    ctx.fillStyle = MUTED + '0.85)';
    ctx.fillText(sub1, x, y + 76);

    ctx.fillStyle = 'rgba(' + GOLD + ',0.55)';
    ctx.fillText(sub2, x, y + 96);
  }

  function drawCard(ctx, sky) {
    background(ctx);
    vignette(ctx);
    header(ctx, sky, 'THE SKY WHEN YOU WERE BORN');

    drawDome(ctx, sky, CARD_W / 2, 680, 326);

    hairline(ctx, 1058, 150, CARD_W - 150, 0.20);

    var s = sky.sun.sign, m = sky.moon.sign, a = sky.ascSign;
    factColumn(ctx, 250, 1112, 'SUN',
      s.name,
      degStr(s.deg) + ' tropical',
      sky.sun.sidSign.name + ' ' + degStr(sky.sun.sidSign.deg) + ' sidereal');
    factColumn(ctx, 540, 1112, 'MOON',
      m.name,
      degStr(m.deg) + ' tropical',
      sky.moon.sidSign.name + ' ' + degStr(sky.moon.sidSign.deg) + ' sidereal');
    factColumn(ctx, 830, 1112, 'RISING',
      a ? a.name : '—',
      a ? degStr(a.deg) + ' tropical' : '',
      sky.ascSidSign ? sky.ascSidSign.name + ' ' + degStr(sky.ascSidSign.deg) + ' sidereal' : '');

    ctx.textAlign = 'center';
    ctx.font = '400 15px ' + SANS;
    ctx.fillStyle = MUTED + '0.95)';
    ctx.fillText(sky.phaseName + ', ' + Math.round(sky.illum * 100) + '% lit  ·  Moon in ' +
      sky.nakshatra + ', pada ' + sky.pada, CARD_W / 2, 1252);

    var sunState = sky.sun.alt >= 0
      ? 'Sun ' + Math.round(sky.sun.alt) + '° above the horizon'
      : 'Sun ' + Math.round(-sky.sun.alt) + '° below the horizon';
    ctx.fillStyle = MUTED + '0.75)';
    ctx.fillText(sky.planetsAbove + ' of 5 planets above the horizon  ·  ' + sunState,
      CARD_W / 2, 1278);

    hairline(ctx, 1302, 300, CARD_W - 300, 0.14);
    ctx.font = '400 12px ' + SANS;
    ctx.fillStyle = MUTED + '0.55)';
    var coord = Math.abs(sky.lat).toFixed(2) + '°' + (sky.lat >= 0 ? 'N' : 'S') + '  ' +
      Math.abs(sky.lon).toFixed(2) + '°' + (sky.lon >= 0 ? 'E' : 'W') + '  ·  ' +
      sky.offsetLabel + '  ·  sidereal by Lahiri ayanamsa';
    spaced(ctx, coord, CARD_W / 2, 1330, 1.2);
    grain(ctx);
  }

  /* ---------------------------------------------------------------- orrery */

  function buildScene(sky) {
    var rot = A.Rotation_EQJ_ECL(sky.time);
    var scene = { orbits: {}, bodies: [] };
    ORRERY.forEach(function (def) {
      var name = def[0], period = def[1];
      var v = A.RotateVector(rot, A.HelioVector(name, sky.time));
      scene.bodies.push({ name: name, x: v.x, y: v.y, z: v.z, dist: Math.hypot(v.x, v.y, v.z), def: def });
      var pts = [], N = 128;
      for (var i = 0; i <= N; i++) {
        var tt = A.MakeTime(new Date(sky.date.getTime() + ((i / N) - 0.5) * period * 86400000));
        var h = A.RotateVector(rot, A.HelioVector(name, tt));
        pts.push([h.x, h.y, h.z]);
      }
      scene.orbits[name] = pts;
    });
    return scene;
  }

  var orreryView = { yaw: 0.55, elev: toRad(38), dragging: false, lastX: 0, lastY: 0 };

  function project3(x, y, z, view, cx, cy, S) {
    var ca = Math.cos(view.yaw), sa = Math.sin(view.yaw);
    var X = x * ca - y * sa;
    var Y = x * sa + y * ca;
    var ce = Math.cos(view.elev), se = Math.sin(view.elev);
    var sx = X;
    var sy = Y * se - z * ce;
    var depth = Y * ce + z * se;
    return { x: cx + sx * S, y: cy + sy * S, depth: depth };
  }

  function radialScale(dist) { return Math.pow(dist, 0.55); }

  function drawOrrery(ctx, sky) {
    if (!sky.scene) sky.scene = buildScene(sky);
    var scene = sky.scene;
    background(ctx);
    vignette(ctx);
    header(ctx, sky, 'THE SOLAR SYSTEM AT THAT MOMENT');

    var cx = CARD_W / 2, cy = 700;

    // fit
    var maxX = 0, minY = 1e9, maxY = -1e9;
    ORRERY.forEach(function (def) {
      var pts = scene.orbits[def[0]];
      for (var i = 0; i < pts.length; i++) {
        var rr = radialScale(Math.hypot(pts[i][0], pts[i][1], pts[i][2]));
        var k = rr / Math.max(1e-6, Math.hypot(pts[i][0], pts[i][1], pts[i][2]));
        var q2 = project3(pts[i][0] * k, pts[i][1] * k, pts[i][2] * k, orreryView, 0, 0, 1);
        maxX = Math.max(maxX, Math.abs(q2.x));
        minY = Math.min(minY, q2.y);
        maxY = Math.max(maxY, q2.y);
      }
    });
    var S = Math.min(430 / maxX, 640 / Math.max(1e-6, maxY - minY));
    cy = 700 - ((minY + maxY) / 2) * S;

    // faint plane
    var pg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 400);
    pg.addColorStop(0, 'rgba(70,100,170,0.10)');
    pg.addColorStop(1, 'rgba(70,100,170,0)');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.arc(cx, cy, 400, 0, TAU); ctx.fill();

    // orbits
    ORRERY.forEach(function (def) {
      var name = def[0], col = def[3];
      var pts = scene.orbits[name];
      var proj = [];
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var rr = radialScale(Math.hypot(p[0], p[1], p[2]));
        var k = rr / Math.max(1e-6, Math.hypot(p[0], p[1], p[2]));
        proj.push(project3(p[0] * k, p[1] * k, p[2] * k, orreryView, cx, cy, S));
      }
      var dmin = Infinity, dmax = -Infinity;
      proj.forEach(function (q) { dmin = Math.min(dmin, q.depth); dmax = Math.max(dmax, q.depth); });
      ctx.lineWidth = 1;
      for (var j = 0; j < proj.length - 1; j++) {
        var t = (proj[j].depth - dmin) / Math.max(1e-6, dmax - dmin);
        ctx.beginPath();
        ctx.moveTo(proj[j].x, proj[j].y);
        ctx.lineTo(proj[j + 1].x, proj[j + 1].y);
        ctx.strokeStyle = hexA(col, 0.07 + t * 0.17);
        ctx.stroke();
      }
    });

    // sun
    var sunG = ctx.createRadialGradient(cx, cy, 0, cx, cy, 52);
    sunG.addColorStop(0, 'rgba(255,242,208,1)');
    sunG.addColorStop(0.16, 'rgba(255,214,140,0.42)');
    sunG.addColorStop(1, 'rgba(255,170,80,0)');
    ctx.fillStyle = sunG;
    ctx.beginPath(); ctx.arc(cx, cy, 52, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, TAU);
    ctx.fillStyle = '#fff3d6'; ctx.fill();

    // bodies sorted by depth
    var draw = scene.bodies.map(function (b) {
      var rr = radialScale(b.dist);
      var k = rr / Math.max(1e-6, b.dist);
      return { b: b, q: project3(b.x * k, b.y * k, b.z * k, orreryView, cx, cy, S) };
    });
    draw.sort(function (a, b) { return a.q.depth - b.q.depth; });

    draw.forEach(function (d) {
      var b = d.b, q = d.q;
      var rad = Math.max(3.2, Math.min(12, 3 + Math.log10(b.def[2] / 2440) * 4.2));
      var g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad * 3.2);
      g.addColorStop(0, hexA(b.def[3], 0.55));
      g.addColorStop(1, hexA(b.def[3], 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(q.x, q.y, rad * 3.2, 0, TAU); ctx.fill();

      if (b.name === 'Saturn') {
        ctx.save();
        ctx.translate(q.x, q.y);
        ctx.rotate(-0.35);
        ctx.beginPath();
        ctx.ellipse(0, 0, rad * 2.3, rad * 0.72, 0, 0, TAU);
        ctx.strokeStyle = hexA(b.def[3], 0.75);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, TAU);
      ctx.fillStyle = b.def[3]; ctx.fill();

      if (b.name === 'Earth') {
        ctx.beginPath(); ctx.arc(q.x, q.y, rad + 6, 0, TAU);
        ctx.strokeStyle = 'rgba(' + GOLD + ',0.65)';
        ctx.lineWidth = 1; ctx.stroke();
      }

      ctx.font = '400 12px ' + SANS;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = b.name === 'Earth' ? 'rgba(' + GOLD + ',0.95)' : 'rgba(180,190,210,0.8)';
      ctx.fillText(b.name, q.x + rad + (b.name === 'Saturn' ? 22 : 10), q.y - (b.name === 'Saturn' ? 4 : 0));
      ctx.textBaseline = 'alphabetic';
    });

    // captions
    hairline(ctx, 1096, 150, CARD_W - 150, 0.20);
    ctx.textAlign = 'center';
    ctx.font = '300 34px ' + SERIF;
    ctx.fillStyle = INK;
    ctx.fillText('Sun in ' + sky.sun.sign.name + '   ·   Moon in ' + sky.moon.sign.name +
      (sky.ascSign ? '   ·   Rising ' + sky.ascSign.name : ''), CARD_W / 2, 1150);

    ctx.font = '400 15px ' + SANS;
    ctx.fillStyle = MUTED + '0.95)';
    ctx.fillText(sky.phaseName + ', ' + Math.round(sky.illum * 100) + '% lit  ·  Moon in ' +
      sky.nakshatra + ', pada ' + sky.pada, CARD_W / 2, 1186);

    ctx.fillStyle = MUTED + '0.65)';
    ctx.font = '400 13px ' + SANS;
    ctx.fillText('Earth is the gold ring. Every orbit traced from the ephemeris across one revolution.', CARD_W / 2, 1246);
    ctx.fillText('Distances compressed for display.', CARD_W / 2, 1268);

    hairline(ctx, 1302, 300, CARD_W - 300, 0.14);
    ctx.font = '400 12px ' + SANS;
    ctx.fillStyle = MUTED + '0.55)';
    spaced(ctx, sky.dateLine + '  ·  ' + sky.offsetLabel + '  ·  heliocentric, ecliptic of J2000',
      CARD_W / 2, 1330, 1.2);
    grain(ctx);
  }


  /* ==================================================================
     PANCHANGA — the five limbs, each with the arithmetic that produced it,
     and classical attributes quoted from named editions.
     ================================================================== */

  var TITHI_NAMES = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
    'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi',
    'Trayodashi', 'Chaturdashi', 'Purnima'];

  var YOGA_NAMES = ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
    'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva',
    'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyana', 'Parigha',
    'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'];

  var VARA_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var VARA_LORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];

  var MOVABLE_KARANA = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti'];

  // Brihat Samhita 98.4-5: presiding deities of the 27 nakshatras, in order from Ashwini.
  var NAK_DEVATA = ['Ashvini Devas', 'Yama', 'Agni', 'Prajapati', 'Soma', 'Rudra',
    'Aditi', 'Brihaspati', 'Sarpa', 'Pitris', 'Bhaga', 'Aryaman', 'Savita', 'Tvashtri',
    'Vayu', 'Indragni', 'Mitra', 'Indra', 'Prajapati', 'Apa', 'Vishvedeva', 'Vishnu',
    'Vasu', 'Varuna', 'Ajaikapat', 'Ahirbudhnya', 'Pushya'];

  // Brihat Samhita 99.1: lords of the fifteen lunar days.
  var TITHI_LORDS = ['Brahma', 'Vidhata', 'Hari', 'Yama', 'Moon', 'Subrahmanya',
    'Indra', 'Vasu', 'Sarpa', 'Dharma', 'Shiva', 'Savita', 'Manmatha', 'Kali', 'Vishvedeva'];

  var TITHI_CLASSES = [
    { name: 'Nanda', tithis: [1, 6, 11] },
    { name: 'Bhadra', tithis: [2, 7, 12] },
    { name: 'Vijaya', tithis: [3, 8, 13] },
    { name: 'Rikta', tithis: [4, 9, 14] },
    { name: 'Purna', tithis: [5, 10, 15] }
  ];

  var BS98 = 'Brihat Samhita 98';
  var BS99 = 'Brihat Samhita 99';
  var MC1 = 'Muhurta Chintamani 1';

  var SOURCE_URLS = {
    bs98: 'https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229361.html',
    bs99: 'https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229362.html',
    mc1: 'https://vedicpupil.in/library/books/muhurta-chintamani/chapter-1'
  };

  // Brihat Samhita 98.6-11: the seven nakshatra classes and the acts each governs.
  var NAK_CLASS_DEFS = {
    Dhruva: { label: 'Dhruva · stable', verse: '98.6', members: ['Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Rohini'],
      rule: 'those of Uttaraphalguni, Uttarasadha and Uttarabadrapada together with the constellation of Rohini are known as (Dhruva) stable asterisms',
      acts: 'Coronation of kings, expiatory ceremonies, planting of trees, the building of towns, acts of public utility, the sowing of seeds and acts of permanent effects' },
    Tikshna: { label: 'Tikshna · sharp', verse: '98.7', members: ['Mula', 'Ardra', 'Jyeshtha', 'Ashlesha'],
      rule: 'The constellations (nakshatra) of Mula, Ardra, Jyeshtha and Ashlesha are known as (Tikshna) sharp asterisms',
      acts: 'Punishment, incantations, raising of goblins, imprisonment of person, acts of torture, of separation or of union' },
    Ugra: { label: 'Ugra · severe', verse: '98.8', members: ['Purva Phalguni', 'Purva Ashadha', 'Purva Bhadrapada', 'Bharani', 'Magha'],
      rule: 'The constellations (nakshatra) of Purvaphalguni, Purvasadha, Purvabadrapada, Bharani and Magha are known as (Ugra) severe asterisms',
      acts: 'Acts of disgrace, destruction, deceit, imprisonment, poison, burning, beating with weapons and the like' },
    Laghu: { label: 'Laghu · light', verse: '98.9', members: ['Hasta', 'Ashwini', 'Pushya'],
      rule: 'The constellations (nakshatra) of Hasta, Ashvini and Pushya are known as (Laghu) light asterisms',
      acts: 'Sales, acts of sexual love, acquisition of knowledge, wearing of ornaments, arts, sculpture, medicine, purchase of carriage and the like' },
    Mridu: { label: 'Mridu · soft', verse: '98.10', members: ['Anuradha', 'Chitra', 'Revati', 'Mrigashira'],
      rule: 'The constellations (nakshatra) of Anuradha, Citra, Revati and Mrigasirsa are known as (Mridu) soft asterisms',
      acts: 'Acts of friendship, sexual union, the purchase of clothes, the wearing or making of ornaments, any auspicious deeds and music' },
    'Mridu-Tikshna': { label: 'Mridu-Tikshna · mixed', verse: '98.11', members: ['Krittika', 'Vishakha'],
      rule: 'The constellations (nakshatra) of Krittika and Visakha are known as (Mridu-Tikshna) soft and sharp asterisms and they produce effects of mixed character',
      acts: '' },
    Chara: { label: 'Chara · movable', verse: '98.11', members: ['Shravana', 'Dhanishta', 'Shatabhisha', 'Hasta', 'Swati'],
      rule: 'Sravana, Dhanistha, Satabhishaj, Hasta and Svati are asterisms through which when the Moon passes shall be commenced works of a moving character',
      acts: 'works of a moving character' }
  };

  // Brihat Samhita 99.4-8: the karana lords and the acts each governs.
  var KARANA_INFO = {
    Bava: { lord: 'Indra', verse: '99.6', text: 'In a Bava Karana shall be done deeds of an auspicious, a moveable or a fixed character as well as deeds for the promotion of a person\'s health or comfort.' },
    Balava: { lord: 'Brahma', verse: '99.6', text: 'In a Balava Karana shall be done acts of charity and acts of help to Brahmanas.' },
    Kaulava: { lord: 'Mitra', verse: '99.6', text: 'In a Kaulava Karana shall be done joyful deeds and those for the acquisition of friends' },
    Taitila: { lord: 'Aryaman', verse: '99.6', text: 'in a Taitila Karana shall be done deeds liked by the public at large and also houses shall be built.' },
    Gara: { lord: 'Bhu', verse: '99.7', text: 'In a Gara Karana lands shall be tilled, seeds sown, houses built and the like.' },
    Vanija: { lord: 'Shri', verse: '99.7', text: 'In a Vanija Karana, works of a fixed nature shall be done as well as dealings with merchants.' },
    Vishti: { lord: 'Yama', verse: '99.7', text: 'In a Vishti or Bhadra Karana, auspicious deeds shall not be done but acts aimed at the ruin of enemies and those connected with poison may be done.' },
    Shakuni: { lord: 'Kali', verse: '99.8', text: 'In a Sakuni Karana a person shall do acts for the increase of his health and comfort, shall take medicine and shall learn or repeat the Mula mantras (magical formulae).' },
    Chatushpada: { lord: 'Vrisha', verse: '99.8', text: 'In a Catuspada Karana a person shall do deeds connected with cows, Brahmanas, the Pitris and the king.' },
    Naga: { lord: 'Sarpa', verse: '99.8', text: 'In a Naga Karana a person shall do works of a fixed nature, cruel deeds, acts of stealth and wicked deeds.' },
    Kimstughna: { lord: 'Vayu', verse: '99.8', text: 'In a Kimstughna Karana, a person shall do any work for the increase of his health and comfort as well as auspicious deeds.' }
  };

  var Q = {
    tithiClass: { ref: 'Brihat Samhita 99.2', url: SOURCE_URLS.bs99,
      text: 'The 1st, 6th and 11th lunar days are known as Nanda; the 2nd, 7th, and 12th, lunar days are known as Bhadra; the 3rd, 8th and 13th lunar days are known as Vijaya; the 4th, 9th, and 14th lunar days are known as Rikta and the 5th, 10th and 15th lunar days are known as Purna.' },
    tithiLord: { ref: 'Brihat Samhita 99.1', url: SOURCE_URLS.bs99,
      text: 'The lords of the 15 lunar days are respectively - 1. Brahma, 2. Vidhata, 3. Hari, 4. Yama, 5. Moon, 6. Subrahmanya, 7. Indra, 8. Vasu, 9. Sarpa, 10. Dharma, 11. Shiva, 12. Savita, 13. Manmatha, 14. Kali and 15. Vishvedeva.' },
    tithiUse: { ref: 'Brihat Samhita 99.2', url: SOURCE_URLS.bs99,
      text: 'A person shall commence works suited to the Devas presiding over particular lunar days.' },
    mcTithi: { ref: 'Muhurta Chintamani 1.4', url: SOURCE_URLS.mc1,
      text: 'Nanda, Bhadra, Jaya, Rikta and Purna are the tithis; in the bright fortnight (sita) [their three rounds] are inauspicious, middling and good, in the dark fortnight good, middling and bad; on Friday, Wednesday, Tuesday, Saturday and Thursday [respectively] they are successful (siddha).' },
    mcMrta: { ref: 'Muhurta Chintamani 1.5', url: SOURCE_URLS.mc1,
      text: 'The fruitless (mrta) tithis, from Sunday, are Nanda, Bhadra, Nanda (nandika), Jaya, Rikta, Bhadra and Purna. The nakshatras burnt (dagdha) for the weekdays from Sunday are Bharani, Chitra, Uttara Ashadha, Dhanishtha, Uttara Phalguni, Jyeshtha and Revati.' },
    mcYama: { ref: 'Muhurta Chintamani 1.9', url: SOURCE_URLS.mc1,
      text: 'On the weekdays beginning with Sunday [these nakshatras occur]: Magha, Vishakha, Ardra (shiva), Mula, Krittika (vahni), Rohini (brahma) and Hasta (kara), in order from Sunday, are the Yamaghantakas (yamaghantaka); they are to be avoided in auspicious work, and necessarily in travel.' },
    mcAvoid: { ref: 'Muhurta Chintamani 1.34', url: SOURCE_URLS.mc1,
      text: 'The birth nakshatra, birth month and birth tithi; Vyatipata, Vishti (bhadra), Vaidhriti, Amavasya and ancestor (pitri) days; lost and added tithis; deficient and intercalary months; Kulika, half-prahara, Pata, and [the first] three ghatikas of Vishkambha and Vajra are to be avoided.' },
    karanaLord: { ref: 'Brihat Samhita 99.4', url: SOURCE_URLS.bs99,
      text: 'The lords of the seven Karanas are, viz. Bava, Balava, Kaulava, Taitila, Gara, Vanija, and Vishti, are Indra, Brahma, Mitra, Aryaman, Bhu, Shri and Yama.' },
    karanaFixed: { ref: 'Brihat Samhita 99.5', url: SOURCE_URLS.bs99,
      text: 'The four Dhruva (fixed) Karanas are - Sakuni, Catuspada, Naga and Kimstughna and they begin from the second half of the 14th day of the waning moon. These are sacred to Kali, Vrisha, Sarpa and Vayu respectively.' }
  };

  var MRTA_TITHI = ['Nanda', 'Bhadra', 'Nanda', 'Vijaya', 'Rikta', 'Bhadra', 'Purna'];
  var DAGDHA_NAK = ['Bharani', 'Chitra', 'Uttara Ashadha', 'Dhanishta', 'Uttara Phalguni', 'Jyeshtha', 'Revati'];
  var YAMAGHANTA = ['Magha', 'Vishakha', 'Ardra', 'Mula', 'Krittika', 'Rohini', 'Hasta'];

  function f2(x) { return (Math.round(x * 100) / 100).toFixed(2); }

  function karanaAt(e) {
    var k = Math.floor(e / 6);                    // 0..59 half-tithis
    var name, rule;
    if (k === 0) { name = 'Kimstughna'; rule = 'first half of Shukla Pratipada'; }
    else if (k >= 57) { name = ['Shakuni', 'Chatushpada', 'Naga'][k - 57]; rule = 'fixed karana of the waning fortnight'; }
    else { name = MOVABLE_KARANA[(k - 1) % 7]; rule = 'movable karana, repeating in sevens'; }
    return { name: name, index: k, rule: rule };
  }

  function computePanchang(sky, inp) {
    var sunL = sky.sun.lon, moonL = sky.moon.lon;
    var e = norm360(moonL - sunL);
    var tithiIdx = Math.floor(e / 12);            // 0..29
    var shukla = e < 180;
    var inPak = tithiIdx % 15;                    // 0..14
    var tithiName = (inPak === 14) ? (shukla ? 'Purnima' : 'Amavasya') : TITHI_NAMES[inPak];
    var classIdx = inPak % 5;
    var tithiClass = TITHI_CLASSES[classIdx].name;

    var sid = norm360(moonL - sky.ayanamsa);
    var nakIdx = Math.floor(sid / (360 / 27));
    var pada = Math.floor((sid - nakIdx * (360 / 27)) / (360 / 108)) + 1;
    var nakName = NAK[nakIdx];

    var ysum = norm360(sunL + moonL);
    var yogaIdx = Math.floor(ysum / (360 / 27));
    var yogaName = YOGA_NAMES[yogaIdx];

    var kar = karanaAt(e);

    // vara: the weekday of the local civil day, reckoned from sunrise.
    var civilDow = new Date(Date.UTC(inp.y, inp.mo - 1, inp.d)).getUTCDay();
    var sunrise = null;
    try {
      var midnight = new Date(Date.UTC(inp.y, inp.mo - 1, inp.d, 0, 0, 0));
      var localMid = new Date(midnight.getTime() - (sky.offsetMin || 0) * 60000);
      var rs = A.SearchRiseSet(A.Body.Sun, sky.observer, 1, A.MakeTime(localMid), 1);
      if (rs) sunrise = rs.date;
    } catch (err) { sunrise = null; }
    var beforeSunrise = sunrise ? (sky.date.getTime() < sunrise.getTime()) : false;
    var varaIdx = beforeSunrise ? (civilDow + 6) % 7 : civilDow;

    return {
      elongation: e, sunLon: sunL, moonLon: moonL, siderealMoon: sid,
      tithiIdx: tithiIdx, tithiNum: tithiIdx + 1, tithiInPaksha: inPak + 1,
      tithiName: tithiName, paksha: shukla ? 'Shukla' : 'Krishna',
      tithiClass: tithiClass, tithiLord: TITHI_LORDS[inPak],
      nakIdx: nakIdx, nakName: nakName, pada: pada, nakDevata: NAK_DEVATA[nakIdx],
      yogaIdx: yogaIdx, yogaNum: yogaIdx + 1, yogaName: yogaName, yogaSum: ysum,
      karana: kar.name, karanaRule: kar.rule, karanaLord: (KARANA_INFO[kar.name] || {}).lord,
      varaIdx: varaIdx, vara: VARA_NAMES[varaIdx], varaLord: VARA_LORD[varaIdx],
      civilDow: civilDow, sunrise: sunrise, beforeSunrise: beforeSunrise
    };
  }

  function nakClassOf(name) {
    var out = [];
    for (var k in NAK_CLASS_DEFS) {
      if (NAK_CLASS_DEFS[k].members.indexOf(name) >= 0) out.push(k);
    }
    return out;
  }

  /* ==================================================================
     SCENE — the sky as a room you stand in.
     Canvas 2D with a hand-rolled perspective camera. Eye at the origin,
     +x east, +y up, +z north. Stars sit on the unit sphere.
     ================================================================== */

  var FOV = toRad(65);
  var GROUND_Y = -0.006;
  var cam = { yaw: 0, pitch: toRad(6), tYaw: 0, tPitch: toRad(6), dragging: false };
  var SKYV = null;

  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function makeCam(W, H) {
    var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    var ch = Math.cos(cam.yaw), sh = Math.sin(cam.yaw);
    var f = [sh * cp, sp, ch * cp];
    var r = [ch, 0, -sh];
    var u = [-sp * sh, cp, -sp * ch];
    var focal = (H / 2) / Math.tan(FOV / 2);
    return {
      f: f, r: r, u: u, focal: focal, W: W, H: H,
      px: function (x, y, z) {
        var zc = x * f[0] + y * f[1] + z * f[2];
        if (zc <= 0.06) return null;
        var inv = focal / zc;
        return {
          x: W / 2 + (x * r[0] + y * r[1] + z * r[2]) * inv,
          y: H / 2 - (x * u[0] + y * u[1] + z * u[2]) * inv,
          d: zc
        };
      }
    };
  }

  function altazVec(alt, az) {
    var a = toRad(alt), z = toRad(az);
    var ca = Math.cos(a);
    return [ca * Math.sin(z), Math.sin(a), ca * Math.cos(z)];
  }

  function buildSkyVectors(sky) {
    var rot = A.Rotation_EQJ_HOR(sky.time, sky.observer);

    var n = STARS.length;
    var pos = new Float32Array(n * 3);
    var mag = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var s = STARS[i];
      var v = A.VectorFromSphere(new A.Spherical(s[1], norm360(s[0]), 1), sky.time);
      var h = A.RotateVector(rot, v);
      pos[i * 3] = -h.y; pos[i * 3 + 1] = h.z; pos[i * 3 + 2] = h.x;
      mag[i] = s[2];
    }

    var lines = [];
    for (var j = 0; j < LINES.length; j++) {
      var seg = LINES[j], arr = new Float32Array(seg.length * 3);
      for (var k = 0; k < seg.length; k++) {
        var vv = A.VectorFromSphere(new A.Spherical(seg[k][1], norm360(seg[k][0]), 1), sky.time);
        var hh = A.RotateVector(rot, vv);
        arr[k * 3] = -hh.y; arr[k * 3 + 1] = hh.z; arr[k * 3 + 2] = hh.x;
      }
      lines.push(arr);
    }

    var labels = [];
    for (var m = 0; m < CONSTEL.length; m++) {
      var c = CONSTEL[m];
      var cv = A.VectorFromSphere(new A.Spherical(c[2], norm360(c[1]), 1), sky.time);
      var ch2 = A.RotateVector(rot, cv);
      labels.push({ name: c[0], v: [-ch2.y, ch2.z, ch2.x] });
    }

    var ecl = [];
    var rotE = A.Rotation_ECT_EQD(sky.time);
    for (var lon = 0; lon <= 360; lon += 2) {
      var hz = eclipticToHorizon(lon % 360, sky.time, sky.observer, rotE);
      ecl.push(altazVec(hz.altitude, hz.azimuth));
    }

    var bodies = sky.objects.map(function (o) {
      return { key: o.key, label: o.label, colour: o.colour, r: o.r, glow: o.glow,
        alt: o.alt, az: o.az, v: altazVec(o.alt, o.az) };
    });

    SKYV = { stars: pos, mag: mag, lines: lines, labels: labels, ecl: ecl, bodies: bodies,
      sunAlt: sky.sun.alt, illum: sky.illum, waxing: sky.waxing };
  }

  function skyPalette(sunAlt) {
    var dayT = clamp((sunAlt + 6) / 14, 0, 1);
    var twi = clamp(1 - Math.abs(sunAlt + 1) / 8, 0, 1);
    var zen = [Math.round(lerp(6, 58, dayT)), Math.round(lerp(9, 108, dayT)), Math.round(lerp(20, 168, dayT))];
    var hor = [Math.round(lerp(17, 186, dayT)), Math.round(lerp(23, 208, dayT)), Math.round(lerp(40, 226, dayT))];
    hor = [Math.round(lerp(hor[0], 176, twi * 0.85)), Math.round(lerp(hor[1], 98, twi * 0.85)),
      Math.round(lerp(hor[2], 58, twi * 0.85))];
    return { zen: zen, hor: hor, dayT: dayT,
      starFade: clamp((-sunAlt - 3) / 9, 0, 1),
      ground: [Math.round(lerp(9, 52, dayT)), Math.round(lerp(11, 48, dayT)), Math.round(lerp(16, 38, dayT))] };
  }


  function drawMoonLit(ctx, x, y, R, f, waxing) {
    var p = Math.acos(Math.max(-1, Math.min(1, 1 - 2 * f)));
    var b = R * Math.abs(Math.cos(p));
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(waxing ? 1 : -1, 1);
    ctx.beginPath();
    ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2, false);
    if (f >= 0.5) ctx.ellipse(0, 0, b, R, 0, Math.PI / 2, 3 * Math.PI / 2, false);
    else ctx.ellipse(0, 0, b, R, 0, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
    ctx.fillStyle = 'rgba(238,243,255,0.96)';
    ctx.fill();
    ctx.restore();
  }

  function drawSkyScene(ctx, W, H, sky) {
    if (!SKYV) buildSkyVectors(sky);
    var P = skyPalette(SKYV.sunAlt);
    var C = makeCam(W, H);

    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgb(' + P.zen[0] + ',' + P.zen[1] + ',' + P.zen[2] + ')');
    g.addColorStop(0.6, 'rgb(' + Math.round(lerp(P.zen[0], P.hor[0], 0.6)) + ',' +
      Math.round(lerp(P.zen[1], P.hor[1], 0.6)) + ',' + Math.round(lerp(P.zen[2], P.hor[2], 0.6)) + ')');
    g.addColorStop(1, 'rgb(' + P.hor[0] + ',' + P.hor[1] + ',' + P.hor[2] + ')');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(158,143,224,' + (0.14 + 0.12 * P.starFade).toFixed(2) + ')';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    var started = false;
    for (var i = 0; i < SKYV.ecl.length; i++) {
      var e = SKYV.ecl[i];
      if (e[1] < -0.02) { started = false; continue; }
      var p = C.px(e[0], e[1], e[2]);
      if (!p) { started = false; continue; }
      if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    if (P.starFade > 0.01) {
      var buckets = [];
      for (var b = 0; b < 12; b++) buckets.push([]);
      for (var s = 0; s < SKYV.mag.length; s++) {
        var m = SKYV.mag[s];
        if (m > 6.0) continue;
        var px = SKYV.stars[s * 3], py = SKYV.stars[s * 3 + 1], pz = SKYV.stars[s * 3 + 2];
        if (py < 0) continue;
        var q = C.px(px, py, pz);
        if (!q) continue;
        var bi = clamp(Math.floor((6.0 - m) / 0.5), 0, 11);
        buckets[bi].push(q.x, q.y);
      }
      for (var bi2 = 0; bi2 < 12; bi2++) {
        var arr = buckets[bi2];
        if (!arr.length) continue;
        var a = (0.30 + Math.pow(bi2 / 11, 1.6) * 0.78) * P.starFade;
        ctx.fillStyle = 'rgba(216,228,255,' + a.toFixed(3) + ')';
        var size = bi2 >= 10 ? 3.2 : bi2 >= 8 ? 2.5 : bi2 >= 5 ? 1.9 : 1.4;
        for (var k = 0; k < arr.length; k += 2) {
          ctx.fillRect(arr[k] - size / 2, arr[k + 1] - size / 2, size, size);
        }
      }
      for (var t = 0; t < SKYV.mag.length; t++) {
        if (SKYV.mag[t] > 1.6 || SKYV.stars[t * 3 + 1] < 0) continue;
        var qq = C.px(SKYV.stars[t * 3], SKYV.stars[t * 3 + 1], SKYV.stars[t * 3 + 2]);
        if (!qq) continue;
        var gg = ctx.createRadialGradient(qq.x, qq.y, 0, qq.x, qq.y, 12);
        gg.addColorStop(0, 'rgba(222,234,255,' + (0.38 * P.starFade).toFixed(3) + ')');
        gg.addColorStop(1, 'rgba(220,232,255,0)');
        ctx.fillStyle = gg;
        ctx.beginPath(); ctx.arc(qq.x, qq.y, 12, 0, TAU); ctx.fill();
      }
    }

    ctx.strokeStyle = 'rgba(146,172,222,' + (0.04 + 0.07 * P.starFade).toFixed(3) + ')';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var L = 0; L < SKYV.lines.length; L++) {
      var seg = SKYV.lines[L], pen = false;
      for (var ii = 0; ii < seg.length; ii += 3) {
        if (seg[ii + 1] < 0) { pen = false; continue; }
        var lp = C.px(seg[ii], seg[ii + 1], seg[ii + 2]);
        if (!lp) { pen = false; continue; }
        if (!pen) { ctx.moveTo(lp.x, lp.y); pen = true; } else ctx.lineTo(lp.x, lp.y);
      }
    }
    ctx.stroke();

    ctx.font = '400 11px ' + SANS;
    ctx.textAlign = 'center';
    for (var n2 = 0; n2 < SKYV.labels.length; n2++) {
      var lb = SKYV.labels[n2];
      if (lb.v[1] < 0.04) continue;
      var q2 = C.px(lb.v[0], lb.v[1], lb.v[2]);
      if (!q2 || q2.x < -80 || q2.x > W + 80 || q2.y < -30 || q2.y > H + 30) continue;
      ctx.fillStyle = 'rgba(150,172,206,' + (0.14 + 0.28 * P.starFade).toFixed(3) + ')';
      ctx.fillText(lb.name.toUpperCase(), q2.x, q2.y);
    }

    var horizonY = H / 2 + C.focal * Math.tan(cam.pitch);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, Math.max(0, horizonY), W, H - Math.max(0, horizonY));
    ctx.clip();
    var gg2 = ctx.createLinearGradient(0, horizonY, 0, H);
    gg2.addColorStop(0, 'rgb(' + P.ground[0] + ',' + P.ground[1] + ',' + P.ground[2] + ')');
    gg2.addColorStop(1, 'rgb(' + Math.round(P.ground[0] * 0.42) + ',' +
      Math.round(P.ground[1] * 0.42) + ',' + Math.round(P.ground[2] * 0.5) + ')');
    ctx.fillStyle = gg2;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    ctx.strokeStyle = 'rgba(164,184,218,0.22)';
    ctx.lineWidth = 1;
    var rings = [0.018, 0.035, 0.07, 0.14, 0.28, 0.55, 1.0];
    for (var ri = 0; ri < rings.length; ri++) {
      var d = rings[ri];
      ctx.beginPath();
      var pen2 = false;
      for (var ang = 0; ang <= 360; ang += 4) {
        var ra = toRad(ang);
        var pp = C.px(Math.sin(ra) * d, GROUND_Y, Math.cos(ra) * d);
        if (!pp) { pen2 = false; continue; }
        if (!pen2) { ctx.moveTo(pp.x, pp.y); pen2 = true; } else ctx.lineTo(pp.x, pp.y);
      }
      ctx.stroke();
    }
    for (var az = 0; az < 360; az += 30) {
      var ar = toRad(az);
      ctx.beginPath();
      var pen3 = false;
      for (var rr = 0.015; rr <= 1.1; rr *= 1.14) {
        var sp2 = C.px(Math.sin(ar) * rr, GROUND_Y, Math.cos(ar) * rr);
        if (!sp2) { pen3 = false; continue; }
        if (!pen3) { ctx.moveTo(sp2.x, sp2.y); pen3 = true; } else ctx.lineTo(sp2.x, sp2.y);
      }
      ctx.stroke();
    }
    ctx.restore();

    if (horizonY > -2 && horizonY < H + 2) {
      var hg = ctx.createLinearGradient(0, horizonY - 26, 0, horizonY + 26);
      hg.addColorStop(0, 'rgba(' + P.hor[0] + ',' + P.hor[1] + ',' + P.hor[2] + ',0)');
      hg.addColorStop(0.5, 'rgba(' + P.hor[0] + ',' + P.hor[1] + ',' + P.hor[2] + ',0.6)');
      hg.addColorStop(1, 'rgba(' + P.hor[0] + ',' + P.hor[1] + ',' + P.hor[2] + ',0)');
      ctx.fillStyle = hg;
      ctx.fillRect(0, horizonY - 26, W, 52);
      ctx.strokeStyle = 'rgba(' + GOLD + ',0.32)';
      ctx.beginPath(); ctx.moveTo(0, horizonY); ctx.lineTo(W, horizonY); ctx.stroke();
    }

    var CARD = [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SW', 225], ['W', 270], ['NW', 315]];
    for (var ci = 0; ci < CARD.length; ci++) {
      var az2 = CARD[ci][1];
      var cv2 = C.px(Math.sin(toRad(az2)), 0, Math.cos(toRad(az2)));
      if (!cv2 || cv2.x < 12 || cv2.x > W - 12) continue;
      var major = az2 % 90 === 0;
      ctx.strokeStyle = 'rgba(' + GOLD + ',' + (major ? 0.55 : 0.22) + ')';
      ctx.beginPath();
      ctx.moveTo(cv2.x, cv2.y - (major ? 9 : 5));
      ctx.lineTo(cv2.x, cv2.y + (major ? 9 : 5));
      ctx.stroke();
      if (major) {
        ctx.fillStyle = 'rgba(' + GOLD + ',0.85)';
        ctx.font = '500 12px ' + SANS;
        ctx.textAlign = 'center';
        ctx.fillText(CARD[ci][0], cv2.x, cv2.y - 16);
      }
    }

    var vis = [];
    for (var bi3 = 0; bi3 < SKYV.bodies.length; bi3++) {
      var o = SKYV.bodies[bi3];
      if (o.alt < -1) continue;
      var q3 = C.px(o.v[0], o.v[1], o.v[2]);
      if (!q3) continue;
      vis.push({ o: o, q: q3 });
    }
    vis.sort(function (a, b) { return b.o.alt - a.o.alt; });
    var placed = [];
    for (var vi = 0; vi < vis.length; vi++) {
      var it = vis[vi], q4 = it.q, ob = it.o;
      var fade = clamp((ob.alt + 1) / 6, 0, 1);

      if (ob.key === 'Sun') {
        var sg = ctx.createRadialGradient(q4.x, q4.y, 0, q4.x, q4.y, 120);
        sg.addColorStop(0, 'rgba(255,246,224,' + (0.85 * fade).toFixed(2) + ')');
        sg.addColorStop(0.18, 'rgba(255,214,150,' + (0.42 * fade).toFixed(2) + ')');
        sg.addColorStop(1, 'rgba(255,170,80,0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(q4.x, q4.y, 120, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(q4.x, q4.y, 13, 0, TAU);
        ctx.fillStyle = 'rgba(255,250,238,' + fade.toFixed(2) + ')'; ctx.fill();
      } else if (ob.key === 'Moon') {
        ctx.save();
        ctx.globalAlpha = fade;
        drawMoonLit(ctx, q4.x, q4.y, 11, SKYV.illum, SKYV.waxing);
        ctx.restore();
        var mg = ctx.createRadialGradient(q4.x, q4.y, 8, q4.x, q4.y, 40);
        mg.addColorStop(0, 'rgba(214,226,255,' + (0.18 * fade).toFixed(2) + ')');
        mg.addColorStop(1, 'rgba(214,226,255,0)');
        ctx.fillStyle = mg;
        ctx.beginPath(); ctx.arc(q4.x, q4.y, 40, 0, TAU); ctx.fill();
      } else {
        var pg = ctx.createRadialGradient(q4.x, q4.y, 0, q4.x, q4.y, ob.glow * 0.7);
        pg.addColorStop(0, hexA(ob.colour, 0.40 * fade));
        pg.addColorStop(1, hexA(ob.colour, 0));
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.arc(q4.x, q4.y, ob.glow * 0.7, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(q4.x, q4.y, ob.r * 0.55 + 2, 0, TAU);
        ctx.fillStyle = hexA(ob.colour, fade); ctx.fill();
      }

      var ly = q4.y - 16;
      for (var pi = 0; pi < placed.length; pi++) {
        if (Math.abs(placed[pi].x - q4.x) < 66 && Math.abs(placed[pi].y - ly) < 15) ly = placed[pi].y - 16;
      }
      placed.push({ x: q4.x, y: ly });
      ctx.textAlign = 'left';
      ctx.font = '500 12px ' + SANS;
      ctx.fillStyle = 'rgba(230,236,246,' + (0.92 * fade).toFixed(2) + ')';
      ctx.fillText(ob.label, q4.x + 14, ly + 4);
      ctx.font = '400 10px ' + SANS;
      ctx.fillStyle = 'rgba(150,165,192,' + (0.78 * fade).toFixed(2) + ')';
      ctx.fillText(ob.alt.toFixed(0) + '\u00b0', q4.x + 14, ly + 17);
    }
  }

  function drawSolarScene(ctx, W, H, sky) {
    if (!sky.scene) sky.scene = buildScene(sky);
    var scene = sky.scene;

    var g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.78);
    g.addColorStop(0, '#0a1122');
    g.addColorStop(1, '#04060d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    var maxX = 0, minY = 1e9, maxY = -1e9;
    ORRERY.forEach(function (def) {
      var pts = scene.orbits[def[0]];
      for (var i = 0; i < pts.length; i++) {
        var rr = radialScale(Math.hypot(pts[i][0], pts[i][1], pts[i][2]));
        var k = rr / Math.max(1e-6, Math.hypot(pts[i][0], pts[i][1], pts[i][2]));
        var q2 = project3(pts[i][0] * k, pts[i][1] * k, pts[i][2] * k, orreryView, 0, 0, 1);
        maxX = Math.max(maxX, Math.abs(q2.x));
        minY = Math.min(minY, q2.y);
        maxY = Math.max(maxY, q2.y);
      }
    });
    var S = Math.min((W * 0.42) / maxX, (H * 0.74) / Math.max(1e-6, maxY - minY));
    var cx = W / 2, cy = H / 2 - ((minY + maxY) / 2) * S;

    var pg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.5);
    pg.addColorStop(0, 'rgba(70,100,170,0.10)');
    pg.addColorStop(1, 'rgba(70,100,170,0)');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.arc(cx, cy, Math.min(W, H) * 0.5, 0, TAU); ctx.fill();

    ORRERY.forEach(function (def) {
      var name = def[0], col = def[3];
      var pts = scene.orbits[name];
      var proj = [];
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var rr = radialScale(Math.hypot(p[0], p[1], p[2]));
        var k = rr / Math.max(1e-6, Math.hypot(p[0], p[1], p[2]));
        proj.push(project3(p[0] * k, p[1] * k, p[2] * k, orreryView, cx, cy, S));
      }
      var dmin = Infinity, dmax = -Infinity;
      proj.forEach(function (q) { dmin = Math.min(dmin, q.depth); dmax = Math.max(dmax, q.depth); });
      ctx.lineWidth = 1;
      for (var j = 0; j < proj.length - 1; j++) {
        var t = (proj[j].depth - dmin) / Math.max(1e-6, dmax - dmin);
        ctx.beginPath();
        ctx.moveTo(proj[j].x, proj[j].y);
        ctx.lineTo(proj[j + 1].x, proj[j + 1].y);
        ctx.strokeStyle = hexA(col, 0.06 + t * 0.16);
        ctx.stroke();
      }
    });

    var sunG = ctx.createRadialGradient(cx, cy, 0, cx, cy, 58);
    sunG.addColorStop(0, 'rgba(255,242,208,1)');
    sunG.addColorStop(0.16, 'rgba(255,214,140,0.42)');
    sunG.addColorStop(1, 'rgba(255,170,80,0)');
    ctx.fillStyle = sunG;
    ctx.beginPath(); ctx.arc(cx, cy, 58, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, TAU);
    ctx.fillStyle = '#fff3d6'; ctx.fill();

    var labelBoxes = [];
    var draw = scene.bodies.map(function (b) {
      var rr = radialScale(b.dist);
      var k = rr / Math.max(1e-6, b.dist);
      return { b: b, q: project3(b.x * k, b.y * k, b.z * k, orreryView, cx, cy, S) };
    });
    draw.sort(function (a, b) { return a.q.depth - b.q.depth; });

    draw.forEach(function (d) {
      var b = d.b, q = d.q;
      var rad = Math.max(3.4, Math.min(13, 3.4 + Math.log10(b.def[2] / 2440) * 4.4));
      var g2 = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad * 3.2);
      g2.addColorStop(0, hexA(b.def[3], 0.55));
      g2.addColorStop(1, hexA(b.def[3], 0));
      ctx.fillStyle = g2;
      ctx.beginPath(); ctx.arc(q.x, q.y, rad * 3.2, 0, TAU); ctx.fill();

      if (b.name === 'Saturn') {
        ctx.save();
        ctx.translate(q.x, q.y);
        ctx.rotate(-0.35);
        ctx.beginPath();
        ctx.ellipse(0, 0, rad * 2.3, rad * 0.72, 0, 0, TAU);
        ctx.strokeStyle = hexA(b.def[3], 0.75);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, TAU);
      ctx.fillStyle = b.def[3]; ctx.fill();

      if (b.name === 'Earth') {
        ctx.beginPath(); ctx.arc(q.x, q.y, rad + 7, 0, TAU);
        ctx.strokeStyle = 'rgba(' + GOLD + ',0.7)';
        ctx.lineWidth = 1; ctx.stroke();
      }

      ctx.font = '400 12px ' + SANS;
      var tw = ctx.measureText(b.name).width;
      var lx = q.x + rad + (b.name === 'Saturn' ? 24 : 10);
      var ly = q.y - (b.name === 'Saturn' ? 4 : 0);
      var cands = [
        { x: lx, y: ly, align: 'left' },
        { x: q.x - rad - 10 - tw, y: ly, align: 'left' },
        { x: q.x, y: q.y - rad - 17, align: 'center' },
        { x: q.x, y: q.y + rad + 22, align: 'center' }
      ];
      var pick = null;
      for (var ci = 0; ci < cands.length; ci++) {
        var bx = cands[ci].align === 'center' ? cands[ci].x - tw / 2 : cands[ci].x;
        var box = { x: bx - 3, y: cands[ci].y - 11, w: tw + 6, h: 15 };
        var hit = false;
        for (var li = 0; li < labelBoxes.length; li++) {
          var ob = labelBoxes[li];
          if (box.x < ob.x + ob.w && box.x + box.w > ob.x && box.y < ob.y + ob.h && box.y + box.h > ob.y) { hit = true; break; }
        }
        if (!hit) { labelBoxes.push(box); pick = cands[ci]; break; }
      }
      if (!pick && b.name === 'Earth') pick = cands[0];
      if (pick) {
        ctx.textAlign = pick.align;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = b.name === 'Earth' ? 'rgba(' + GOLD + ',0.95)' : 'rgba(186,196,214,0.82)';
        ctx.fillText(b.name, pick.x, pick.y);
        ctx.textBaseline = 'alphabetic';
      }
    });
  }

  /* ==================================================================
     GLOBE — a stylised Earth you turn with a finger.
     Orthographic projection of country outlines, gold city marks, and
     a click anywhere to stand there. No texture, no network.
     ================================================================== */

  var GLOBE = {
    canvas: null, ctx: null, W: 0, H: 0, R: 0, cx: 0, cy: 0,
    lon0: 78, lat0: 22, tLon: 78, tLat: 22,
    drag: false, moved: false, lastX: 0, lastY: 0, downX: 0, downY: 0,
    hits: [], sel: null, hover: null, pal: null, raf: 0
  };

  var GLOBE_LABELS = ['New Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Kolkata',
    'Hyderabad', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Guwahati', 'Kochi', 'Srinagar'];

  function globePalette() {
    var cs = getComputedStyle(document.documentElement);
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? {
      ocean: '#0f1a2e', land: '#16233c', coast: 'rgba(233,194,122,.34)',
      grat: 'rgba(233,194,122,.09)', rim: 'rgba(233,194,122,.5)',
      shade: 'rgba(0,0,0,.55)', dot: '#e9c27a', dotRing: 'rgba(10,17,34,.85)',
      label: 'rgba(233,194,122,.95)', labelDim: 'rgba(200,210,228,.55)', halo: '#0c1626'
    } : {
      ocean: '#eef1f6', land: '#f8f5ec', coast: 'rgba(14,27,56,.38)',
      grat: 'rgba(14,27,56,.08)', rim: 'rgba(14,27,56,.22)',
      shade: 'rgba(14,27,56,.13)', dot: '#a87c1e', dotRing: 'rgba(255,255,255,.95)',
      label: 'rgba(14,27,56,.86)', labelDim: 'rgba(85,96,122,.62)', halo: '#ffffff'
    };
  }

  function globeResize() {
    var c = GLOBE.canvas;
    if (!c) return;
    var w = c.parentNode.clientWidth || 520;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    GLOBE.W = w;
    GLOBE.H = w;
    c.width = Math.round(w * dpr);
    c.height = Math.round(w * dpr);
    c.style.height = w + 'px';
    GLOBE.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    GLOBE.cx = w / 2;
    GLOBE.cy = w / 2;
    GLOBE.R = w * 0.415;
    GLOBE.pal = globePalette();
  }

  function ortho(lon, lat) {
    var l0 = toRad(GLOBE.lon0), p0 = toRad(GLOBE.lat0);
    var l = toRad(lon - GLOBE.lon0), p = toRad(lat);
    var cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    var x = Math.cos(p) * Math.sin(l);
    var y = -(Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l));
    if (cosc < 0) {
      // behind the limb: pin to the silhouette so fills stay continuous
      var m = Math.hypot(x, y) || 1;
      return { x: GLOBE.cx + (x / m) * GLOBE.R, y: GLOBE.cy + (y / m) * GLOBE.R, vis: false };
    }
    return { x: GLOBE.cx + x * GLOBE.R, y: GLOBE.cy + y * GLOBE.R, vis: true };
  }

  function unproject(px, py) {
    var x = (px - GLOBE.cx) / GLOBE.R, y = (py - GLOBE.cy) / GLOBE.R;
    var rho = Math.hypot(x, y);
    if (rho > 1) return null;
    var c = Math.asin(Math.min(1, rho));
    var p0 = toRad(GLOBE.lat0), l0 = toRad(GLOBE.lon0);
    var sp = Math.cos(c) * Math.sin(p0) + (rho === 0 ? 0 : (y * Math.sin(c) * Math.cos(p0)) / rho);
    var lat = Math.asin(Math.max(-1, Math.min(1, sp)));
    var lon = l0 + Math.atan2(x * Math.sin(c), rho * Math.cos(c) * Math.cos(p0) - y * Math.sin(c) * Math.sin(p0));
    var latD = lat * 180 / Math.PI;
    var lonD = ((lon * 180 / Math.PI + 540) % 360) - 180;
    return { lat: latD, lon: lonD };
  }

  function globeDraw() {
    var g = GLOBE, ctx = g.ctx, P = g.pal || globePalette();
    if (!ctx) return;
    ctx.clearRect(0, 0, g.W, g.H);

    // soft ground shadow under the sphere
    ctx.save();
    ctx.beginPath(); ctx.arc(g.cx, g.cy + g.R * 0.06, g.R * 1.02, 0, TAU);
    ctx.fillStyle = 'rgba(14,27,56,.06)';
    ctx.filter = 'blur(14px)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, 0, TAU); ctx.clip();

    ctx.fillStyle = P.ocean;
    ctx.fillRect(g.cx - g.R, g.cy - g.R, g.R * 2, g.R * 2);

    // land
    ctx.lineWidth = 0.7;
    ctx.lineJoin = 'round';
    for (var i = 0; i < GEO.length; i++) {
      var ring = GEO[i];
      ctx.beginPath();
      var pen = false;
      for (var k = 0; k < ring.length; k++) {
        var p = ortho(ring[k][0], ring[k][1]);
        if (!p.vis) { pen = false; continue; }
        if (!pen) { ctx.moveTo(p.x, p.y); pen = true; } else ctx.lineTo(p.x, p.y);
      }
      ctx.fillStyle = P.land;
      ctx.strokeStyle = P.coast;
      ctx.fill();
      ctx.stroke();
    }

    // graticule
    ctx.strokeStyle = P.grat;
    ctx.lineWidth = 0.6;
    var lat, lon, pp, pen2;
    for (lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath(); pen2 = false;
      for (lon = -180; lon <= 180; lon += 4) {
        pp = ortho(lon, lat);
        if (!pp.vis) { pen2 = false; continue; }
        if (!pen2) { ctx.moveTo(pp.x, pp.y); pen2 = true; } else ctx.lineTo(pp.x, pp.y);
      }
      ctx.stroke();
    }
    for (lon = -180; lon < 180; lon += 30) {
      ctx.beginPath(); pen2 = false;
      for (lat = -80; lat <= 80; lat += 4) {
        pp = ortho(lon, lat);
        if (!pp.vis) { pen2 = false; continue; }
        if (!pen2) { ctx.moveTo(pp.x, pp.y); pen2 = true; } else ctx.lineTo(pp.x, pp.y);
      }
      ctx.stroke();
    }

    // sphere shading: light from the upper left
    var sh = ctx.createRadialGradient(g.cx - g.R * 0.42, g.cy - g.R * 0.48, g.R * 0.1,
      g.cx, g.cy, g.R * 1.22);
    sh.addColorStop(0, 'rgba(255,255,255,' + (document.documentElement.getAttribute('data-theme') === 'dark' ? '.05' : '.55') + ')');
    sh.addColorStop(0.55, 'rgba(255,255,255,0)');
    sh.addColorStop(1, P.shade);
    ctx.fillStyle = sh;
    ctx.fillRect(g.cx - g.R, g.cy - g.R, g.R * 2, g.R * 2);

    ctx.restore();

    // rim
    ctx.beginPath(); ctx.arc(g.cx, g.cy, g.R, 0, TAU);
    ctx.strokeStyle = P.rim; ctx.lineWidth = 1; ctx.stroke();

    // city marks
    g.hits = [];
    var placed = [];
    for (var ci = 0; ci < CITIES.length; ci++) {
      var c = CITIES[ci];
      var q = ortho(c[3], c[2]);
      if (!q.vis) continue;
      var isSel = g.sel && g.sel.name === c[0];
      g.hits.push({ x: q.x, y: q.y, city: c });
      ctx.beginPath(); ctx.arc(q.x, q.y, isSel ? 4.4 : 2.6, 0, TAU);
      ctx.fillStyle = P.dot; ctx.fill();
      ctx.lineWidth = 1.2; ctx.strokeStyle = P.dotRing; ctx.stroke();
      if (isSel) {
        ctx.beginPath(); ctx.arc(q.x, q.y, 10, 0, TAU);
        ctx.strokeStyle = P.dot; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(q.x, q.y, 15, 0, TAU);
        ctx.strokeStyle = 'rgba(168,124,30,.35)'; ctx.lineWidth = 1; ctx.stroke();
      }
    }
    // labels after marks so they sit on top, and away from other marks
    var dots = [];
    for (var di = 0; di < CITIES.length; di++) {
      var dq = ortho(CITIES[di][3], CITIES[di][2]);
      if (dq.vis) dots.push(dq);
    }
    var order = [];
    for (var oi = 0; oi < CITIES.length; oi++) {
      var oc = CITIES[oi];
      var isSelO = g.sel && g.sel.name === oc[0];
      if (isSelO) order.unshift(oc);
      else if (GLOBE_LABELS.indexOf(oc[0]) >= 0) order.push(oc);
    }
    for (var li = 0; li < order.length; li++) {
      var cc = order[li];
      var isSel2 = g.sel && g.sel.name === cc[0];
      var qq = ortho(cc[3], cc[2]);
      if (!qq.vis) continue;
      ctx.font = (isSel2 ? '500 ' : '400 ') + (isSel2 ? 11.5 : 10.5) + 'px ' + SANS;
      var tw2 = ctx.measureText(cc[0]).width;
      var cands = [
        { x: qq.x + 10, y: qq.y + 3.6, a: 'left' },
        { x: qq.x - 10 - tw2, y: qq.y + 3.6, a: 'left' },
        { x: qq.x, y: qq.y - 11, a: 'center' },
        { x: qq.x, y: qq.y + 16, a: 'center' }
      ];
      var chosen = null;
      for (var ci2 = 0; ci2 < cands.length; ci2++) {
        var cx2 = cands[ci2].a === 'center' ? cands[ci2].x - tw2 / 2 : cands[ci2].x;
        var box = { x: cx2 - 2, y: cands[ci2].y - 10, w: tw2 + 4, h: 13 };
        var bad = false;
        for (var bi2 = 0; bi2 < dots.length; bi2++) {
          var dd = dots[bi2];
          if (dd.x > box.x - 4 && dd.x < box.x + box.w + 4 && dd.y > box.y - 3 && dd.y < box.y + box.h + 3) { bad = true; break; }
        }
        if (!bad) {
          for (var pi2 = 0; pi2 < placed.length; pi2++) {
            var b3 = placed[pi2];
            if (box.x < b3.x + b3.w && box.x + box.w > b3.x && box.y < b3.y + b3.h && box.y + box.h > b3.y) { bad = true; break; }
          }
        }
        if (!bad) { placed.push(box); chosen = cands[ci2]; break; }
      }
      if (!chosen) {
        if (!isSel2) continue;
        chosen = cands[0];
      }
      ctx.textAlign = chosen.a;
      if (isSel2) {
        ctx.lineWidth = 3.2; ctx.lineJoin = 'round';
        ctx.strokeStyle = P.halo;
        ctx.strokeText(cc[0], chosen.x, chosen.y);
      }
      ctx.fillStyle = isSel2 ? P.label : P.labelDim;
      ctx.fillText(cc[0], chosen.x, chosen.y);
    }

    // unnamed pick
    if (g.sel && !g.sel.name) {
      var uq = ortho(g.sel.lon, g.sel.lat);
      if (uq.vis) {
        ctx.beginPath(); ctx.arc(uq.x, uq.y, 4.6, 0, TAU);
        ctx.fillStyle = P.dot; ctx.fill();
        ctx.beginPath(); ctx.arc(uq.x, uq.y, 11, 0, TAU);
        ctx.strokeStyle = P.dot; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(uq.x, uq.y, 16.5, 0, TAU);
        ctx.strokeStyle = 'rgba(168,124,30,.3)'; ctx.lineWidth = 1; ctx.stroke();
      }
    }
  }

  function globeTick() {
    var g = GLOBE;
    var moving = false;
    if (Math.abs(g.tLon - g.lon0) > 0.01) { g.lon0 += (g.tLon - g.lon0) * 0.16; moving = true; }
    else g.lon0 = g.tLon;
    if (Math.abs(g.tLat - g.lat0) > 0.01) { g.lat0 += (g.tLat - g.lat0) * 0.16; moving = true; }
    else g.lat0 = g.tLat;
    if (moving) globeDraw();
    g.raf = moving ? requestAnimationFrame(globeTick) : 0;
  }

  function globeRecenter(lon, lat) {
    var d = ((lon - GLOBE.lon0 + 540) % 360) - 180;
    GLOBE.tLon = GLOBE.lon0 + d;
    GLOBE.tLat = Math.max(-62, Math.min(62, lat));
    if (!GLOBE.raf) GLOBE.raf = requestAnimationFrame(globeTick);
  }

  function globeInit(canvas, onPick) {
    GLOBE.canvas = canvas;
    GLOBE.ctx = canvas.getContext('2d');
    globeResize();
    globeDraw();

    canvas.addEventListener('pointerdown', function (e) {
      GLOBE.drag = true; GLOBE.moved = false;
      GLOBE.downX = GLOBE.lastX = e.clientX;
      GLOBE.downY = GLOBE.lastY = e.clientY;
      canvas.classList.add('dragging');
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!GLOBE.drag) return;
      var dx = e.clientX - GLOBE.lastX, dy = e.clientY - GLOBE.lastY;
      GLOBE.lastX = e.clientX; GLOBE.lastY = e.clientY;
      if (Math.abs(e.clientX - GLOBE.downX) + Math.abs(e.clientY - GLOBE.downY) > 4) GLOBE.moved = true;
      if (!GLOBE.moved) return;
      GLOBE.lon0 -= dx * 0.34;
      GLOBE.lat0 = Math.max(-72, Math.min(72, GLOBE.lat0 + dy * 0.34));
      GLOBE.tLon = GLOBE.lon0; GLOBE.tLat = GLOBE.lat0;
      globeDraw();
    });
    function up(e) {
      if (!GLOBE.drag) return;
      GLOBE.drag = false;
      canvas.classList.remove('dragging');
      if (GLOBE.moved) return;
      var r = canvas.getBoundingClientRect();
      var px = e.clientX - r.left, py = e.clientY - r.top;
      // city first
      for (var i = 0; i < GLOBE.hits.length; i++) {
        var h = GLOBE.hits[i];
        if (Math.hypot(h.x - px, h.y - py) < 13) {
          onPick({ lat: h.city[2], lon: h.city[3], name: h.city[0], country: h.city[1], tz: h.city[4] });
          return;
        }
      }
      var ll = unproject(px, py);
      if (ll) onPick({ lat: ll.lat, lon: ll.lon, name: null, tz: null });
    }
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', function () { GLOBE.drag = false; canvas.classList.remove('dragging'); });
    window.addEventListener('resize', function () {
      globeResize(); globeDraw();
    });
  }

  function globeSelect(sel) {
    GLOBE.sel = sel;
    if (sel) globeRecenter(sel.lon, sel.lat);
    GLOBE.pal = globePalette();
    globeDraw();
  }

  /* ==================================================================
     STORY — a quiet entry, then one long scroll that explains itself.
     One state object feeds the page, the plates and the scene.
     ================================================================== */

  var cardCanvas, cardCtx, scn, sctx;
  var SVPX = { w: 800, h: 600 };

  var state = {
    inp: null, sky: null, pc: null, birth: null,
    view: 'sky', screen: 'entry', playing: false, dirty: true, lastT: 0,
    place: { name: 'New Delhi', country: 'India', lat: 28.6139, lon: 77.2090, tz: 'Asia/Kolkata' },
    custom: false
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clockOf(date, offsetMin) {
    if (!date) return '&mdash;';
    var d = new Date(date.getTime() + (offsetMin || 0) * 60000);
    return pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
  }
  function durWords(ms) {
    var m = Math.round(ms / 60000), hh = Math.floor(m / 60);
    m = m % 60;
    var out = '';
    if (hh) out += hh + (hh === 1 ? ' hour' : ' hours');
    if (m) out += (out ? ' ' : '') + m + (m === 1 ? ' minute' : ' minutes');
    return out || 'no time at all';
  }
  var WORDNUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  function words(n) { return WORDNUM[n] || String(n); }

  function plainLat(v) { return Math.abs(v).toFixed(2) + '\u00b0' + (v >= 0 ? 'N' : 'S'); }
  function plainLon(v) { return Math.abs(v).toFixed(2) + '\u00b0' + (v >= 0 ? 'E' : 'W'); }

  function latStr(v) {
    return Math.abs(v).toFixed(2) + '&deg;' + (v >= 0 ? 'N' : 'S');
  }
  function lonStr(v) {
    return Math.abs(v).toFixed(2) + '&deg;' + (v >= 0 ? 'E' : 'W');
  }

  /* ---------- input ---------- */

  function gatherInput() {
    var d = document.getElementById('date').value.split('-').map(Number);
    var t = document.getElementById('time').value.split(':').map(Number);
    var pl = state.place;
    return {
      y: d[0], mo: d[1], d: d[2], h: t[0] || 0, mi: t[1] || 0,
      lat: pl.lat, lon: pl.lon,
      tz: pl.tz || null,
      offsetMin: pl.tz ? 330 : Math.round((parseFloat(document.getElementById('utcoff').value) || 0) * 60),
      place: pl.name || plainLat(pl.lat) + ' ' + plainLon(pl.lon)
    };
  }

  function computeAll() {
    state.inp = gatherInput();
    state.sky = computeSky(state.inp);
    state.pc = computePanchang(state.sky, state.inp);
    state.sky.scene = null;
    SKYV = null;
  }

  function riseSet(sky) {
    var out = { rise: null, set: null };
    try {
      var off = sky.offsetMin || 0;
      var localMid = new Date(Date.UTC(state.inp.y, state.inp.mo - 1, state.inp.d) - off * 60000);
      var rs = A.SearchRiseSet(A.Body.Sun, sky.observer, 1, A.MakeTime(localMid), 1);
      if (rs) out.rise = rs.date;
      var localNoon = new Date(localMid.getTime() + 12 * 3600000);
      var ss = A.SearchRiseSet(A.Body.Sun, sky.observer, -1, A.MakeTime(localNoon), 1);
      if (ss) out.set = ss.date;
    } catch (e) { }
    return out;
  }

  /* ---------- entry ---------- */

  function renderEntry() {
    var pl = state.place;
    document.getElementById('place-name').textContent = pl.name || 'Unnamed point';
    var tzLabel = offsetLabel(state.inp ? state.inp.offsetMin : (pl.tz ? 330 : 330));
    document.getElementById('place-coord').innerHTML =
      latStr(pl.lat) + ' &nbsp;' + lonStr(pl.lon) + ' &nbsp;&middot;&nbsp; ' + tzLabel;
    document.getElementById('lat').value = pl.lat.toFixed(4);
    document.getElementById('lon').value = pl.lon.toFixed(4);
    if (!pl.tz) document.getElementById('utcoff').value = (state.inp ? state.inp.offsetMin / 60 : 5.5);
  }

  function pickPlace(sel) {
    state.place = {
      name: sel.name, country: sel.country, lat: sel.lat, lon: sel.lon, tz: sel.tz || null
    };
    state.custom = !sel.name;
    if (!sel.tz) {
      var off = parseFloat(document.getElementById('utcoff').value);
      document.getElementById('utcoff').value = isNaN(off) ? 5.5 : off;
    }
    computeAll();
    renderEntry();
    globeSelect({ name: state.place.name, lat: sel.lat, lon: sel.lon });
    if (state.screen === 'story') renderStory();
  }

  function showEntry() {
    state.screen = 'entry';
    document.getElementById('story').hidden = true;
    document.getElementById('entry').hidden = false;
    renderEntry();
    globeResize();
    globeDraw();
    window.scrollTo(0, 0);
  }

  /* ---------- chapter I ---------- */

  function twilightSentence(alt) {
    if (alt >= 0) return 'The Sun was still above the horizon, so this is a daylight sky: only the Moon and the brightest planets would have shown.';
    if (alt > -6) return 'That is civil twilight: the Sun had set, and the western sky still held light.';
    if (alt > -12) return 'That is nautical twilight: at sea the horizon would still be faintly visible, and only the brighter stars had come out.';
    if (alt > -18) return 'That is astronomical twilight: the last of the daylight was still draining out of the sky.';
    return 'The sky was fully dark.';
  }

  function chapterSky() {
    var s = state.sky, p = state.pc, rs = riseSet(s);
    var alt = s.sun.alt;
    var h = '';
    h += '<section class="ch" id="ch-sky">';
    h += '<div class="ch-head"><span class="ch-num">I</span><h2>What the sky was</h2></div>';
    h += '<div class="ch-body">';

    var when = '<b>' + clockOf(s.date, s.offsetMin) + '</b> on <b>' + esc(s.shortDate) + '</b>';
    h += '<p class="lead-in">At ' + when + ', from ' + esc(s.place) + ', the Sun stood ' +
      '<span class="num">' + Math.abs(alt).toFixed(1) + '&deg;</span> ' +
      (alt >= 0 ? 'above' : 'below') + ' the horizon. ' + twilightSentence(alt) + '</p>';

    if (rs.set && rs.rise) {
      var nowMs = s.date.getTime(), setT = rs.set.getTime();
      var riseT = rs.rise.getTime();
      if (riseT <= setT) riseT += 86400000;
      var dark = riseT - setT;
      var rel;
      if (alt < 0) rel = 'This moment came ' + durWords(((nowMs - setT) % 86400000 + 86400000) % 86400000) + ' after sunset.';
      else { var srT = riseT; if (srT > nowMs) srT -= 86400000; rel = 'This moment came ' + durWords(nowMs - srT) + ' after sunrise.'; }
      h += '<p>The Sun set at <b>' + clockOf(rs.set, s.offsetMin) + '</b> and rose again at <b>' +
        clockOf(rs.rise, s.offsetMin) + '</b>, leaving ' + durWords(dark) + ' of darkness. ' + rel + '</p>';
    }

    if (s.ascSign) {
      h += '<p>The degree of the zodiac on the eastern horizon, the ascendant, was ' +
        '<b>' + s.ascSign.name + ' ' + s.ascSign.deg.toFixed(1) + '&deg;</b> tropical' +
        (s.ascSidSign ? ', or ' + s.ascSidSign.name + ' ' + s.ascSidSign.deg.toFixed(1) +
          '&deg; by the Lahiri ayanamsa' : '') + '. ' +
        'It is a degree rather than a body: the sky turns, and the degree that is rising is the one a chart records. ' +
        'The ayanamsa for that date is ' + s.ayanamsa.toFixed(2) + '&deg;, the gap between the tropical and sidereal zodiacs, ' +
        'which is why the nakshatra below is counted from the sidereal position.</p>';
    }

    var moonAlt = s.moon.alt;
    h += '<p>The Moon was <b>' + Math.round(s.illum * 100) + '% lit</b> and ' +
      s.elong.toFixed(2) + '&deg; east of the Sun, ' +
      (s.illum < 0.02 ? 'a new moon, which is to say no moon to see' :
        s.illum < 0.1 ? 'a bare crescent' :
        s.illum > 0.98 ? 'full' : 'a ' + s.phaseName.toLowerCase()) + '. ' +
      (moonAlt >= 0
        ? 'It stood <b>' + moonAlt.toFixed(1) + '&deg; above the horizon</b>, and is in the view below.'
        : 'It stood <b>' + Math.abs(moonAlt).toFixed(1) + '&deg; below the horizon</b>, so there was no moon to see: ' +
          'the full-screen sky leaves it out, and the dome below marks it as a hollow circle on the rim.') + '</p>';

    var up = s.objects.filter(function (o) { return o.key !== 'Sun' && o.key !== 'Moon' && o.alt > 0; });
    var down = s.objects.filter(function (o) { return o.key !== 'Sun' && o.key !== 'Moon' && o.alt <= 0; });
    var names = up.map(function (o) { return o.label; });
    if (up.length) {
      var cnt = up.length === 1 ? 'One planet was' : words(up.length) + ' of the five visible planets were';
      cnt = cnt.charAt(0).toUpperCase() + cnt.slice(1);
      h += '<p>' + cnt +
        ' above the horizon: <b>' + names.join(', ').replace(/, ([^,]*)$/, ' and $1') + '</b>' +
        (down.length ? ', while ' + down.map(function (o) { return o.label; }).join(' and ') + ' had set or not yet risen' : '') +
        '. ' + STARS.length.toLocaleString('en-US') + ' stars down to magnitude six are drawn from the catalogue, ' +
        'with constellation lines and names over them.</p>';
    } else {
      h += '<p>None of the five visible planets was above the horizon at that moment.</p>';
    }

    h += '<figure class="plate"><div class="plate-frame"><canvas id="plate-dome"></canvas></div>' +
      '<figcaption><b>The whole dome.</b> Looking straight up from ' + esc(s.place) + '. The centre is the zenith and the rim is the horizon, ' +
      'north at the top. The dashed gold line is the ecliptic. A body drawn as a hollow circle on the rim was below the horizon: ' +
      'the marker sits where it would have risen or set.</figcaption></figure>';

    h += '<dl class="facts">';
    h += '<div class="fact"><dt>Sun</dt><dd>' + Math.abs(alt).toFixed(1) + '&deg;<small>' + (alt >= 0 ? 'above' : 'below') + ' the horizon</small></dd></div>';
    h += '<div class="fact"><dt>Moon</dt><dd>' + Math.round(s.illum * 100) + '%<small>' + s.phaseName.toLowerCase() + '</small></dd></div>';
    h += '<div class="fact"><dt>Ascendant</dt><dd>' + (s.ascSign ? s.ascSign.name : '&mdash;') + '<small>' +
      (s.ascSign ? s.ascSign.deg.toFixed(1) + '&deg; rising' : '') + '</small></dd></div>';
    h += '<div class="fact"><dt>Planets up</dt><dd>' + up.length + ' of 5<small>' +
      (names.length ? names.join(', ') : 'none visible') + '</small></dd></div>';
    h += '</dl>';

    h += '</div></section>';
    return h;
  }

  /* ---------- chapter II: the five limbs ---------- */

  function limbData() {
    var s = state.sky, p = state.pc;
    var out = [];

    out.push({
      kicker: 'Tithi', value: p.paksha + ' ' + p.tithiName,
      sub: 'lunar day ' + p.tithiInPaksha + ' of 15 &middot; lord ' + p.tithiLord,
      math: 'moon  ' + f2(p.moonLon) + '&deg;\n' +
        'sun   ' + f2(p.sunLon) + '&deg;\n' +
        '&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;\n' +
        'elongation = <b>' + f2(p.elongation) + '&deg;</b>\n' +
        'floor(' + f2(p.elongation) + ' / 12) + 1 = <b>' + p.tithiNum + '</b>\n' +
        p.paksha.toLowerCase() + ': ' + f2(p.elongation) + (p.elongation < 180 ? ' &lt; 180' : ' &ge; 180') + '\n' +
        'class: ' + p.tithiInPaksha + ' &rarr; <b>' + p.tithiClass + '</b>',
      quotes: [Q.mcTithi],
      note: 'The lord of this lunar day is <b>' + esc(p.tithiLord) + '</b>. ' +
        'The tithi is the only limb that divides the Moon\u2019s distance from the Sun; the other four divide other angles.'
    });

    var cls = nakClassOf(p.nakName);
    var nq = [];
    if (cls.length) nq.push({ text: NAK_CLASS_DEFS[cls[0]].rule, ref: 'Brihat Samhita ' + NAK_CLASS_DEFS[cls[0]].verse });
    out.push({
      kicker: 'Nakshatra', value: p.nakName,
      sub: 'pada ' + p.pada + ' &middot; devata ' + p.nakDevata,
      math: 'moon      ' + f2(p.moonLon) + '&deg;\n' +
        'ayanamsa  ' + f2(s.ayanamsa) + '&deg;\n' +
        '&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;\n' +
        'sidereal = <b>' + f2(p.siderealMoon) + '&deg;</b>\n' +
        'floor(' + f2(p.siderealMoon) + ' / 13.3333) = <b>' + p.nakIdx + '</b>\n' +
        'index ' + p.nakIdx + ' &rarr; <b>' + p.nakName + '</b>\n' +
        'pada = floor(' + f2(p.siderealMoon % 13.3333) + ' / 3.3333) + 1 = <b>' + p.pada + '</b>',
      quotes: nq,
      note: cls.length
        ? 'Class: <b>' + cls.map(function (k) { return esc(NAK_CLASS_DEFS[k].label); }).join(', ') + '</b>.'
        : 'Brihat Samhita 98.6&ndash;11 does not place this nakshatra in any of its seven classes, so no class is given.'
    });

    var yq = [];
    if (p.yogaName === 'Vyatipata' || p.yogaName === 'Vaidhriti' ||
      p.yogaName === 'Vishkambha' || p.yogaName === 'Vajra') yq.push(Q.mcAvoid);
    out.push({
      kicker: 'Yoga', value: p.yogaName, sub: 'yoga ' + p.yogaNum + ' of 27',
      math: 'sun   ' + f2(p.sunLon) + '&deg;\n' +
        'moon  ' + f2(p.moonLon) + '&deg;\n' +
        '&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;\n' +
        'sum = ' + f2(p.yogaSum) + '&deg;\n' +
        'floor(' + f2(p.yogaSum) + ' / 13.3333) = <b>' + p.yogaIdx + '</b>\n' +
        'index ' + p.yogaIdx + ' &rarr; <b>' + p.yogaName + '</b>',
      quotes: yq,
      note: yq.length
        ? 'This yoga is one of the four the sources name as to be avoided.'
        : 'No attribute for this yoga appears in the sources consulted, so none is given here. The name comes from the standard list of 27.'
    });

    var ki = KARANA_INFO[p.karana] || {};
    out.push({
      kicker: 'Karana', value: p.karana,
      sub: 'lord ' + (ki.lord || '&mdash;') + ' &middot; half a tithi',
      math: 'floor(' + f2(p.elongation) + ' / 6) = <b>' + Math.floor(p.elongation / 6) + '</b> of 60\n' +
        '&rarr; ' + esc(p.karanaRule) + '\n' +
        '&rarr; <b>' + p.karana + '</b>',
      quotes: ki.text ? [{ text: ki.text, ref: 'Brihat Samhita ' + ki.verse }] : [],
      note: ''
    });

    var rise = p.sunrise ? clockOf(p.sunrise, s.offsetMin) : '&mdash;';
    out.push({
      kicker: 'Vara', value: p.vara,
      sub: 'lord ' + p.varaLord + ' &middot; reckoned from sunrise',
      math: 'civil date ' + pad2(state.inp.d) + '-' + pad2(state.inp.mo) + '-' + state.inp.y +
        ' &rarr; ' + VARA_NAMES[p.civilDow] + '\n' +
        'sunrise ' + rise + ', birth ' + pad2(state.inp.h) + ':' + pad2(state.inp.mi) + '\n' +
        (p.beforeSunrise ? 'before sunrise &rarr; previous weekday\n' : 'after sunrise &rarr; same day\n') +
        '&rarr; <b>' + p.vara + '</b>',
      quotes: [Q.mcMrta],
      note: 'For ' + p.vara + ': the fruitless tithi is <b>' + MRTA_TITHI[p.varaIdx] +
        '</b>, the burnt nakshatra <b>' + DAGDHA_NAK[p.varaIdx] +
        '</b>, the yamaghantaka nakshatra <b>' + YAMAGHANTA[p.varaIdx] + '</b>.'
    });

    return out;
  }

  function chapterLimbs() {
    var limbs = limbData();
    var h = '<section class="ch" id="ch-limbs">';
    h += '<div class="ch-head"><span class="ch-num">II</span><h2>What the tradition says</h2></div>';
    h += '<div class="ch-body wide">';
    h += '<p class="lead-in">A panchanga names five things about a moment. Each is an angle divided by a fixed step, ' +
      'and each name comes from a verse. The arithmetic that produced the name sits beside the verse it comes from.</p>';
    h += '<p>Read down the left of each row: the two positions, the subtraction or addition, the division, the index, the name. ' +
      'Nothing in the name is chosen; it falls out of the division. Read the right: the line of the text that names the thing.</p>';
    h += '<div class="limbs">';
    limbs.forEach(function (L, i) {
      h += '<div class="limb">';
      h += '<div class="limb-name"><p class="limb-kicker">' + pad2(i + 1) + ' &middot; ' + esc(L.kicker) + '</p>' +
        '<div class="limb-value">' + L.value + '</div>' +
        '<div class="limb-sub">' + L.sub + '</div></div>';
      h += '<div class="arith">' + L.math + '</div>';
      if (L.quotes && L.quotes.length) {
        h += '<figure class="verse"><blockquote>&ldquo;' + esc(L.quotes[0].text) + '&rdquo;</blockquote>' +
          '<figcaption>' + esc(L.quotes[0].ref) + '</figcaption></figure>';
      } else {
        h += '<figure class="verse empty"><blockquote>The sources consulted name this limb but say nothing about this value of it.</blockquote>' +
          '<figcaption>No quotation</figcaption></figure>';
      }
      if (L.note) h += '<p class="limb-note">' + L.note + '</p>';
      h += '</div>';
    });
    h += '</div></div></section>';
    return h;
  }

  /* ---------- chapter III: what the classification governs ---------- */

  function chapterGoverns() {
    var s = state.sky, p = state.pc;
    var cls = nakClassOf(p.nakName);
    var ki = KARANA_INFO[p.karana] || {};
    var h = '<section class="ch" id="ch-governs">';
    h += '<div class="ch-head"><span class="ch-num">III</span><h2>What the classification governs</h2></div>';
    h += '<div class="ch-body wide">';
    h += '<p class="lead-in">Naming is the easy half. The verses then sort each limb into a group and name the acts that group ' +
      'governs. Only what the quoted line says is repeated here; nothing is extended past it.</p>';
    h += '<div class="gov">';

    var tithiVerse = TITHI_CLASSES.map(function (c) { return c.name; }).join(', ');
    h += '<div class="gov-row"><h3>The lunar day<small>' + esc(p.tithiClass) + '</small></h3><div>' +
      '<p>' + p.paksha + ' ' + p.tithiName + ' is lunar day ' + p.tithiInPaksha +
      ', which falls in the <b>' + esc(p.tithiClass) + '</b> group. The five groups run ' + tithiVerse +
      ', repeating three times through the month.</p>' +
      '<p>Its presiding deity for this lunar day is <b>' + esc(p.tithiLord) + '</b>, and the verse below says works are ' +
      'begun according to the deity of the day.</p>' +
      '<p class="q">&ldquo;' + esc(Q.tithiClass.text) + '&rdquo;</p>' +
      '<p class="q">&ldquo;' + esc(Q.tithiUse.text) + '&rdquo;</p>' +
      '</div></div>';

    h += '<div class="gov-row"><h3>The Moon&rsquo;s station<small>' +
      (cls.length ? esc(NAK_CLASS_DEFS[cls[0]].label) : 'unclassified') + '</small></h3><div>';
    if (cls.length) {
      var d = NAK_CLASS_DEFS[cls[0]];
      h += '<p>' + p.nakName + ' belongs to <b>' + esc(d.label) + '</b>, one of seven classes the text sorts the nakshatras into. ' +
        'The class members are ' + d.members.join(', ') + '.</p>';
      if (d.acts) h += '<p>Acts named for this class: <b>' + esc(d.acts) + '</b>.</p>';
      h += '<p class="q">&ldquo;' + esc(d.rule) + '&rdquo;</p>';
    } else {
      h += '<p>' + p.nakName + ' is not placed in any of the seven classes by Brihat Samhita 98.6&ndash;11, ' +
        'which groups 26 of the 27 nakshatras and leaves this one out. No class is borrowed from another source to fill the gap.</p>';
    }
    h += '</div></div>';

    h += '<div class="gov-row"><h3>The half lunar day<small>' + esc(p.karana) + ' &middot; lord ' + (ki.lord || '&mdash;') + '</small></h3><div>';
    h += '<p>Karana is half a tithi: sixty of them to a month. The seven movable karanas repeat in sevens, and four fixed ones ' +
      'close the waning fortnight. This one is <b>' + esc(p.karana) + '</b>, sacred to <b>' + esc(ki.lord || '\u2014') + '</b>.</p>';
    if (ki.text) h += '<p>Acts named for it: ' + esc(ki.text) + '</p>';
    h += '<p class="q">&ldquo;' + esc(Q.karanaLord.text) + '&rdquo;</p>';
    h += '</div></div>';

    h += '<div class="gov-row"><h3>The weekday<small>' + esc(p.vara) + ' &middot; lord ' + esc(p.varaLord) + '</small></h3><div>';
    h += '<p>The vara is not a planet&rsquo;s day but a sunrise-to-sunrise one. For ' + p.vara +
      ' the text names a fruitless tithi (<b>' + MRTA_TITHI[p.varaIdx] + '</b>), a burnt nakshatra (<b>' +
      DAGDHA_NAK[p.varaIdx] + '</b>) and a yamaghantaka nakshatra (<b>' + YAMAGHANTA[p.varaIdx] +
      '</b>), the last of which the verse says to avoid in travel.</p>';
    h += '<p class="q">&ldquo;' + esc(Q.mcMrta.text) + '&rdquo;</p>';
    h += '<p class="q">&ldquo;' + esc(Q.mcYama.text) + '&rdquo;</p>';
    h += '</div></div>';

    h += '</div></div></section>';
    return h;
  }

  /* ---------- chapter IV: what the texts do not say ---------- */

  function chapterGaps() {
    var s = state.sky, p = state.pc;
    var gaps = [];
    var named = (p.yogaName === 'Vyatipata' || p.yogaName === 'Vaidhriti' ||
      p.yogaName === 'Vishkambha' || p.yogaName === 'Vajra');
    gaps.push({
      h: 'The yoga has a name and no character',
      p: 'No text I could check attributes a quality to each of the twenty-seven yogas. The verse that names yogas among things to avoid ' +
        'names Vyatipata and Vaidhriti, and the first three ghatikas of Vishkambha and Vajra, alongside Vishti and Amavasya. ' +
        (named ? 'This moment falls on ' + p.yogaName + ', which is one of those, so the quotation above does apply to it.'
          : 'This moment falls on ' + p.yogaName + ', which is none of those, so there is nothing to quote.')
    });
    if (p.nakName === 'Punarvasu') {
      gaps.push({
        h: 'Punarvasu has no class here',
        p: 'Brihat Samhita 98.6&ndash;11 groups the nakshatras into seven classes but omits Punarvasu, and this birth moon is in it. ' +
          'Other sources classify it differently. Rather than pick one silently, the page reports the omission.'
      });
    } else {
      gaps.push({
        h: 'One nakshatra is missing from the seven classes',
        p: 'Brihat Samhita 98.6&ndash;11 groups 26 of the 27 nakshatras and leaves Punarvasu out. This moon is not in it, ' +
          'so the gap does not touch this reading, but it is why a class is shown for some births and not others.'
      });
    }
    if (s.moon.alt < 0) {
      gaps.push({
        h: 'The Moon is below the horizon',
        p: 'At this hour the Moon was ' + Math.abs(s.moon.alt).toFixed(1) + '&deg; below the horizon. ' +
          'It governs the tithi and the nakshatra regardless, because those are angles between bodies and not appearances. ' +
          'The sky view draws what could be seen, so the Moon is absent from it.'
      });
    } else {
      gaps.push({
        h: 'Angles, not appearances',
        p: 'The tithi, nakshatra, yoga and karana are angles between bodies, computed whether or not the bodies are above the horizon. ' +
          'The sky view shows what could actually be seen from that point, which is a different question, and the two can disagree.'
      });
    }
    var h = '<section class="ch" id="ch-gaps">';
    h += '<div class="ch-head"><span class="ch-num">IV</span><h2>What the texts do not say</h2></div>';
    h += '<div class="ch-body">';
    h += '<p class="lead-in">Three places where the answer is shorter than you might expect. A tool that filled these silently would be inventing.</p>';
    h += '<div class="gaps">';
    gaps.forEach(function (g) {
      h += '<div class="gap"><h4>' + g.h + '</h4><p>' + g.p + '</p></div>';
    });
    h += '</div></div></section>';
    return h;
  }

  /* ---------- chapter V: visualise ---------- */

  function chapterVisualise() {
    var s = state.sky;
    var h = '<section class="ch" id="ch-visualise">';
    h += '<div class="ch-head"><span class="ch-num">V</span><h2>See it</h2></div>';
    h += '<div class="ch-body">';
    h += '<p class="lead-in">Two views of the same instant: the sky as it stood over ' + esc(s.place) +
      ', and the solar system that produced it. Both open full screen and both stay locked to the birth instant ' +
      'until you move the time yourself.</p>';
    h += '<div class="viz">';
    h += '<button class="viz-tile" data-open="sky">' +
      '<canvas id="prev-sky"></canvas>' +
      '<div class="viz-meta"><h3>The sky from there</h3>' +
      '<p>Stand at the birth point and look up. Drag to turn; the constellation lines and names are drawn where they actually were.</p>' +
      '<span class="open">Open the sky &#8594;</span></div></button>';
    h += '<button class="viz-tile" data-open="solar">' +
      '<canvas id="prev-solar"></canvas>' +
      '<div class="viz-meta"><h3>The solar system</h3>' +
      '<p>Where the planets stood on that date, every orbit traced from the ephemeris across one revolution. Distances are compressed.</p>' +
      '<span class="open">Open the solar system &#8594;</span></div></button>';
    h += '</div>';
    h += '<div class="viz-extra">' +
      '<button class="btn-ghost" id="card-btn">Card, 1080 &times; 1350</button>' +
      '<span class="note">A single image of the same reading, with the dome, the three signs and the phase.</span>' +
      '</div>';
    h += '</div></section>';
    return h;
  }

  /* ---------- colophon ---------- */

  function colophon() {
    var s = state.sky;
    var h = '<div class="shell"><div class="grid2">';
    h += '<div><h4>Sources</h4><ul>' +
      '<li><b>Brihat Samhita</b> of Varahamihira, translated by N. Chidambaram Iyer, 1884. Chapter 98 for the nakshatra ' +
      'classes, their members and their devatas; chapter 99 for the tithi lords, the tithi classes, and the karana lords and acts. ' +
      '<a href="https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229361.html" target="_blank" rel="noopener">Chapter 98</a> &middot; ' +
      '<a href="https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229362.html" target="_blank" rel="noopener">Chapter 99</a></li>' +
      '<li><b>Muhurta Chintamani</b> of Rama Daivajra, chapter 1, verses 1.4, 1.5, 1.9 and 1.34, in the English rendering at ' +
      '<a href="https://vedicpupil.in/library/books/muhurta-chintamani/chapter-1" target="_blank" rel="noopener">VedicPupil</a>.</li>' +
      '</ul></div>';
    h += '<div><h4>Method</h4>' +
      '<p>Positions from <b>astronomy-engine</b>. Sidereal longitudes use the <b>Lahiri ayanamsa</b>, ' +
      'taken as ' + s.ayanamsa.toFixed(3) + '&deg; for this date. ' +
      'The ascendant is found by walking the ecliptic and bisecting the horizon crossing on the eastern side.</p>' +
      '<p>Stars: ' + STARS.length.toLocaleString('en-US') + ' down to magnitude 6, with constellation lines and names, ' +
      'from the d3-celestial catalogue. Country outlines: Natural Earth 110m. ' +
      'Everything is embedded in this file; it runs with no network and no keys.</p>' +
      '<p>This reads the sky and the panchanga. It does not predict events, and no claim is made here that the classifications ' +
      'cause anything.</p></div>';
    h += '</div></div>';
    return h;
  }

  /* ---------- render ---------- */

  function renderStory() {
    document.getElementById('story-id').innerHTML =
      '<b>' + esc(state.sky.place) + '</b> &nbsp;&middot;&nbsp; ' +
      '<span class="d-long">' + esc(state.sky.dateLine) + '</span>' +
      '<span class="d-short">' + esc(state.sky.shortDate) + ' &middot; ' + clockOf(state.sky.date, state.sky.offsetMin) + '</span>';
    var h = chapterSky() + chapterLimbs() + chapterGoverns() + chapterGaps() + chapterVisualise();
    document.getElementById('chapters').innerHTML = h;
    document.getElementById('colophon').innerHTML = colophon();
    drawPlate();
    drawPreviews();
    bindStory();
  }

  function drawPlate() {
    var c = document.getElementById('plate-dome');
    if (!c) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = c.parentNode.clientWidth || 900;
    var h = Math.round(w * 0.76);
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    c.style.width = '100%'; c.style.height = h + 'px';
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#070b16'); g.addColorStop(1, '#04060d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    drawDome(ctx, state.sky, w / 2, h / 2 + h * 0.015, Math.min(w * 0.43, h * 0.46));
  }

  function drawPreviews() {
    var a = document.getElementById('prev-sky');
    if (a) {
      var w = a.parentNode.clientWidth || 480, h = Math.round(w * 0.62);
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      a.width = Math.round(w * dpr); a.height = Math.round(h * dpr);
      a.style.width = '100%'; a.style.height = h + 'px';
      var ctx = a.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cam.yaw = cam.tYaw = toRad(68); cam.pitch = cam.tPitch = toRad(24);
      if (!SKYV) buildSkyVectors(state.sky);
      ctx.fillStyle = '#05070f'; ctx.fillRect(0, 0, w, h);
      var padX = w * 0.03, padY = h * 0.03;
      ctx.save(); ctx.translate(padX, padY);
      drawSkyScene(ctx, w - padX * 2, h - padY * 2, state.sky);
      ctx.restore();
    }
    var b = document.getElementById('prev-solar');
    if (b) {
      var w2 = b.parentNode.clientWidth || 480, h2 = Math.round(w2 * 0.62);
      var dpr2 = Math.min(2, window.devicePixelRatio || 1);
      b.width = Math.round(w2 * dpr2); b.height = Math.round(h2 * dpr2);
      b.style.width = '100%'; b.style.height = h2 + 'px';
      var ctx2 = b.getContext('2d');
      ctx2.setTransform(dpr2, 0, 0, dpr2, 0, 0);
      orreryView.yaw = 0.55; orreryView.elev = toRad(62);
      ctx2.fillStyle = '#05070f'; ctx2.fillRect(0, 0, w2, h2);
      var padX2 = w2 * 0.05, padY2 = h2 * 0.05;
      ctx2.save(); ctx2.translate(padX2, padY2);
      drawSolarScene(ctx2, w2 - padX2 * 2, h2 - padY2 * 2, state.sky);
      ctx2.restore();
    }
  }

  function bindStory() {
    Array.prototype.forEach.call(document.querySelectorAll('.viz-tile'), function (t) {
      t.addEventListener('click', function () {
        openScene(t.getAttribute('data-open'));
      });
    });
    var cb = document.getElementById('card-btn');
    if (cb) cb.addEventListener('click', function () {
      document.getElementById('cardview').hidden = false;
      drawCardNow();
    });
  }

  /* ---------- scene ---------- */

  function sizeScene() {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    SVPX.w = scn.clientWidth || window.innerWidth;
    SVPX.h = scn.clientHeight || window.innerHeight;
    scn.width = Math.round(SVPX.w * dpr);
    scn.height = Math.round(SVPX.h * dpr);
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.dirty = true;
  }

  function drawScene() {
    if (!sctx) return;
    if (state.view === 'sky') {
      if (!SKYV) buildSkyVectors(state.sky);
      drawSkyScene(sctx, SVPX.w, SVPX.h, state.sky);
    } else {
      drawSolarScene(sctx, SVPX.w, SVPX.h, state.sky);
    }
  }

  function updateHUD() {
    var p = state.pc, s = state.sky;
    document.getElementById('hud-place').textContent = s.place;
    document.getElementById('hud-date').textContent = s.dateLine;
    document.getElementById('clock').textContent = clockOf(s.date, s.offsetMin);
    var lines = [
      ['Tithi', p.paksha + ' ' + p.tithiName],
      ['Nakshatra', p.nakName + ', pada ' + p.pada],
      ['Yoga', p.yogaName],
      ['Karana', p.karana],
      ['Rising', s.ascSign ? s.ascSign.name + ' ' + s.ascSign.deg.toFixed(1) + '\u00b0' : '\u2014'],
      ['Sun', s.sun.alt.toFixed(0) + '\u00b0 altitude']
    ];
    var h = '';
    for (var i = 0; i < lines.length; i++) h += '<div>' + lines[i][0] + ' <span>' + esc(lines[i][1]) + '</span></div>';
    document.getElementById('hud-facts').innerHTML = h;
  }

  function openScene(view) {
    state.screen = 'scene';
    state.view = view || 'sky';
    document.getElementById('scene').hidden = false;
    Array.prototype.forEach.call(document.querySelectorAll('.vbtn[data-v]'), function (x) {
      x.classList.toggle('on', x.getAttribute('data-v') === state.view);
    });
    document.getElementById('hint').textContent =
      state.view === 'sky' ? 'Drag to look around' : 'Drag to turn the system';
    document.getElementById('hint').style.opacity = 1;
    sizeScene();
    updateHUD();
    drawScene();
  }

  function closeScene() {
    state.screen = 'story';
    state.playing = false;
    document.getElementById('play').textContent = 'Play';
    document.getElementById('scene').hidden = true;
  }

  /* ---------- time ---------- */

  var playBase = { t0: 0, min0: 0 };
  var SCRUB_RANGE = 360;

  function applyOffset(min) {
    var b = state.birth;
    var base = Date.UTC(b.y, b.mo - 1, b.d, b.h, b.mi, 0);
    var L = new Date(base + min * 60000);
    state.inp = {
      y: L.getUTCFullYear(), mo: L.getUTCMonth() + 1, d: L.getUTCDate(),
      h: L.getUTCHours(), mi: L.getUTCMinutes(),
      lat: b.lat, lon: b.lon, tz: b.tz, offsetMin: b.offsetMin, place: b.place
    };
    state.sky = computeSky(state.inp);
    state.pc = computePanchang(state.sky, state.inp);
    state.sky.scene = null;
    SKYV = null;
    state.dirty = true;
    document.getElementById('scrub').value = Math.round(min);
  }

  function loop(t) {
    requestAnimationFrame(loop);
    if (state.screen !== 'scene') { state.lastT = t; return; }
    var changed = false;
    if (Math.abs(cam.tYaw - cam.yaw) > 1e-4) { cam.yaw += (cam.tYaw - cam.yaw) * 0.2; changed = true; }
    else if (cam.yaw !== cam.tYaw) { cam.yaw = cam.tYaw; changed = true; }
    if (Math.abs(cam.tPitch - cam.pitch) > 1e-4) { cam.pitch += (cam.tPitch - cam.pitch) * 0.2; changed = true; }
    else if (cam.pitch !== cam.tPitch) { cam.pitch = cam.tPitch; changed = true; }

    if (state.playing) {
      if (!state.lastT) state.lastT = t;
      if (t - playBase.t0 > 90) {
        var min = playBase.min0 + ((t - playBase.t0) / 1000) * 55;
        if (min > SCRUB_RANGE) { min = -SCRUB_RANGE; playBase = { t0: t, min0: min }; }
        applyOffset(min);
        changed = true;
      }
    } else state.lastT = t;

    if (changed || state.dirty) { drawScene(); updateHUD(); state.dirty = false; }
  }

  /* ---------- card ---------- */

  function drawCardNow() {
    cardCtx.setTransform(1, 0, 0, 1, 0, 0);
    cardCtx.clearRect(0, 0, CARD_W, CARD_H);
    drawCard(cardCtx, state.sky);
  }

  function downloadCard() {
    var name = 'sky-at-birth-' + document.getElementById('date').value + '.png';
    cardCanvas.toBlob(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }, 'image/png');
  }

  /* ---------- theme ---------- */

  var SUN_ICON = '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/>';
  var MOON_ICON = '<path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.5 8.5 0 1 0 10.2 10.2z"/>';

  function setTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    document.getElementById('theme-icon').innerHTML = mode === 'dark' ? MOON_ICON : SUN_ICON;
    document.getElementById('theme').setAttribute('aria-label',
      mode === 'dark' ? 'Switch to light' : 'Switch to dark');
    try { localStorage.setItem('sky-theme', mode); } catch (e) { }
    if (GLOBE.canvas) { GLOBE.pal = globePalette(); globeDraw(); }
  }

  /* ---------- init ---------- */

  function init() {
    window.onerror = function (m) { document.title = 'ERR ' + m; };

    cardCanvas = document.getElementById('card');
    cardCtx = cardCanvas.getContext('2d');
    cardCanvas.width = CARD_W; cardCanvas.height = CARD_H;
    scn = document.getElementById('sky');
    sctx = scn.getContext('2d');

    var q = {};
    try {
      var sp = new URLSearchParams(location.search);
      sp.forEach(function (v, k) { q[k] = v; });
    } catch (e) { q = {}; }

    var theme = 'light';
    try { theme = localStorage.getItem('sky-theme') || 'light'; } catch (e) { }
    if (q.theme) theme = q.theme;
    setTheme(theme);

    document.getElementById('theme').addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    if (q.date) document.getElementById('date').value = q.date;
    if (q.time) document.getElementById('time').value = q.time;

    // initial place
    var start = CITIES[0];
    if (q.lat && q.lon) {
      state.place = {
        name: q.place || null, country: null,
        lat: parseFloat(q.lat), lon: parseFloat(q.lon), tz: q.tz || null
      };
      if (!q.tz) document.getElementById('utcoff').value = q.utc || 5.5;
    } else if (q.city) {
      var found = CITIES.filter(function (c) { return c[0] === q.city; })[0];
      if (found) state.place = { name: found[0], country: found[1], lat: found[2], lon: found[3], tz: found[4] };
    }
    computeAll();

    globeInit(document.getElementById('globe'), pickPlace);
    globeSelect({ name: state.place.name, lat: state.place.lat, lon: state.place.lon });
    renderEntry();

    ['date', 'time'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', function () {
        computeAll();
        if (state.screen === 'story') renderStory();
      });
    });
    ['lat', 'lon', 'utcoff'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', function () {
        var lat = parseFloat(document.getElementById('lat').value);
        var lon = parseFloat(document.getElementById('lon').value);
        if (isNaN(lat) || isNaN(lon)) return;
        state.place = { name: null, country: null, lat: lat, lon: lon, tz: null };
        computeAll();
        renderEntry();
        globeSelect({ name: null, lat: lat, lon: lon });
        if (state.screen === 'story') renderStory();
      });
    });

    document.getElementById('go').addEventListener('click', function () {
      computeAll();
      state.birth = {
        y: state.inp.y, mo: state.inp.mo, d: state.inp.d, h: state.inp.h, mi: state.inp.mi,
        lat: state.inp.lat, lon: state.inp.lon, tz: state.inp.tz,
        offsetMin: state.inp.offsetMin, place: state.inp.place
      };
      state.screen = 'story';
      document.getElementById('entry').hidden = true;
      document.getElementById('story').hidden = false;
      renderStory();
      window.scrollTo(0, 0);
    });
    document.getElementById('change').addEventListener('click', showEntry);
    document.getElementById('jump').addEventListener('click', function () {
      var el = document.getElementById('ch-visualise');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('back').addEventListener('click', closeScene);
    document.getElementById('cardback').addEventListener('click', function () {
      document.getElementById('cardview').hidden = true;
    });
    document.getElementById('dl').addEventListener('click', downloadCard);

    Array.prototype.forEach.call(document.querySelectorAll('.vbtn[data-v]'), function (b) {
      b.addEventListener('click', function () {
        state.view = b.getAttribute('data-v');
        Array.prototype.forEach.call(document.querySelectorAll('.vbtn[data-v]'), function (x) {
          x.classList.toggle('on', x === b);
        });
        document.getElementById('hint').textContent =
          state.view === 'sky' ? 'Drag to look around' : 'Drag to turn the system';
        state.dirty = true;
      });
    });

    var scrub = document.getElementById('scrub');
    scrub.min = -SCRUB_RANGE; scrub.max = SCRUB_RANGE;
    scrub.addEventListener('input', function () {
      state.playing = false;
      document.getElementById('play').textContent = 'Play';
      applyOffset(+scrub.value);
    });
    document.getElementById('reset').addEventListener('click', function () {
      state.playing = false;
      document.getElementById('play').textContent = 'Play';
      applyOffset(0);
    });
    document.getElementById('play').addEventListener('click', function () {
      state.playing = !state.playing;
      this.textContent = state.playing ? 'Pause' : 'Play';
      playBase = { t0: performance.now(), min0: +scrub.value };
    });

    var drag = { on: false, x: 0, y: 0 };
    scn.addEventListener('pointerdown', function (e) {
      drag.on = true; drag.x = e.clientX; drag.y = e.clientY;
      scn.classList.add('dragging');
      try { scn.setPointerCapture(e.pointerId); } catch (err) { }
    });
    scn.addEventListener('pointermove', function (e) {
      if (!drag.on) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      if (state.view === 'sky') {
        cam.tYaw -= dx * 0.0042;
        cam.tPitch = clamp(cam.tPitch + dy * 0.0042, toRad(-82), toRad(86));
      } else {
        orreryView.yaw += dx * 0.006;
        orreryView.elev = clamp(orreryView.elev + dy * 0.004, toRad(10), toRad(88));
      }
      document.getElementById('hint').style.opacity = 0;
      state.dirty = true;
    });
    function endDrag() { drag.on = false; scn.classList.remove('dragging'); }
    scn.addEventListener('pointerup', endDrag);
    scn.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', function () {
      if (state.screen === 'scene') { sizeScene(); drawScene(); }
      if (state.screen === 'story') { drawPlate(); drawPreviews(); }
    });

    // direct links for screenshots and for handing someone a view
    if (q.screen === 'story' || q.screen === 'scene' || q.screen === 'card') {
      document.getElementById('go').click();
      if (q.section) {
        var sec = document.getElementById('ch-' + q.section);
        if (sec) {
          setTimeout(function () { sec.scrollIntoView({ block: 'start' }); }, 60);
        }
      }
      if (q.screen === 'scene') {
        if (q.yaw) { cam.yaw = cam.tYaw = toRad(+q.yaw); }
        if (q.pitch) { cam.pitch = cam.tPitch = toRad(+q.pitch); }
        openScene(q.view || 'sky');
      }
      if (q.screen === 'card') {
        document.getElementById('cardview').hidden = false;
        drawCardNow();
      }
    }

    requestAnimationFrame(loop);
  }

  /* small hooks so a screenshot run or a console can read the same numbers */
  window.SKYBIRTH = {
    computeSky: computeSky,
    panchang: function (o) { return computePanchang(computeSky(o), o); },
    card: drawCard, canvas: function () { return cardCanvas; },
    state: function () { return state; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
