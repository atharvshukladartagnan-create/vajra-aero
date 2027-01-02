# Redesign checklist

The app stays on Streamlit, so the live address keeps working and every calculation still runs in the original Python. The custom parts are in JavaScript.

## Done
- [x] Landing page: five machines fly in front of the word VAJRA. The pointer tears the picture open like liquid and shows the same moment as an engineering drawing with its equation. Letters change the machine with a shockwave, and holding the button breaks through into the Tejas story. Works without 3D, with a simpler look
- [x] If 3D cannot start, pages show a picture and the real reason
- [x] Scroll-driven home page: the camera travels round the aircraft, with callouts, a throttle, a sideways fleet gallery and a maths section
- [x] Aircraft explorer with callouts
- [x] Flight deck on the Tejas page: throttle and altitude levers, Mach dial, horizon, altitude tape, force arrows, warning lamps
- [x] Custom charts on every page: lines draw in and bend to new values, tooltips, table view, save as image, keyboard arrows
- [x] Every chart says where its numbers come from: calculated, illustrative, estimates, reference values, live data or stored orbits
- [x] Maths page listing each model and its limits
- [x] Loader with real progress, can be skipped
- [x] Heat haze, depth of field, motion blur, reflections, clear coat
- [x] Spring buttons, full-screen menu, page curtain, letter rolls
- [x] Jet cursor with afterburner, off on touch screens and reduced motion
- [x] Black patch fix, Lunar Orbit page crash fix

## Not done
- [ ] Numbers in the metric rows change at once instead of counting up
- [ ] Readouts use Archivo with fixed-width digits, not a monospaced typeface
- [ ] Frame rate has not been measured on a real graphics card

## Known limits
- The Tejas 3D model is built in code to resemble the aircraft. It is not an accurate Mk1A model. To fix that, replace `tejas()` in `hangar/src/models.js` with a licensed, measured model.
- The Tejas model has no angle of attack, climb or turn, so the flight deck shows none.
- The Tejas drag formula was replaced. It used to read 586 kN at Mach 1.8 and 9,000 m, and now reads about 90 kN. It is an estimate for a jet of this size, because real Tejas drag data is not public. Engine thrust is still one fixed number that does not change with height or speed.
