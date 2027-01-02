# Redesign checklist

Still a Streamlit app. All calculations run in the original Python.

## Done
- [x] Black patch filter checks raw bits, so a shader compiler cannot remove it
- [x] Lunar Orbit page crash (`theta` was not defined)
- [x] Spring buttons: lean to the pointer, tilt, compress, overshoot, highlight under the pointer
- [x] Targeting cursor: trails, stretches with speed, locks on to buttons, shows labels; off on touch and reduced motion
- [x] Intro can be skipped with a click or any key
- [x] Full-screen menu, page curtain, letter rolls, 3D stage with reflections and motion blur

## Not done
- [ ] Move off Streamlit to a standalone site
- [ ] Scroll-driven home page with the camera travelling round the aircraft
- [ ] Aircraft explorer with callouts
- [ ] Horizontal fleet gallery
- [ ] Simulator instruments: animated gauges, artificial horizon, force vectors
- [ ] Custom charts to replace Plotly
- [ ] Mathematical models and methodology pages
- [ ] Loader with real progress and system checks
- [ ] Heat haze and depth of field
- [ ] Label every figure as calculated or illustrative

## Known limits
- The Tejas 3D model is built in code to resemble the aircraft. It is not an accurate Mk1A model; replace `tejas()` in `hangar/src/models.js` with a licensed, measured model to fix that.
- The Tejas model has no angle of attack, so none should be shown as calculated.
