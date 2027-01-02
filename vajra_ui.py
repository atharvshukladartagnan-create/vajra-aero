"""Shared visuals for VAJRA: the 3D hangar viewer and one house style for every chart."""
import base64
import json
import re
from pathlib import Path

import numpy as np
import pandas  # noqa: F401  load fully now: plotly can otherwise see it half-imported when two visitors arrive on a cold server
import plotly.graph_objects as go
import streamlit as st
import streamlit.components.v1 as components

_DIST = Path(__file__).parent / "hangar" / "dist"
_viewer = components.declare_component("vajra_hangar", path=str(_DIST)) if (_DIST / "hangar.js").exists() else None

_HOME = Path(__file__).parent / "home" / "dist"
_home = components.declare_component("vajra_home", path=str(_HOME)) if (_HOME / "home.js").exists() else None

_shell = st.components.v2.component("vajra_shell", css=(Path(__file__).parent / "ui" / "shell.css").read_text(encoding="utf-8"),
                                    js="".join((Path(__file__).parent / "ui" / f).read_text(encoding="utf-8") for f in ("feel.js", "shell.js")), isolate_styles=False)

SURFACE = "#111417"
INK, INK_2 = "#f6f1e7", "#b3aea3"
GRID = "rgba(246,241,231,0.10)"
# Page accents are tuned for text. Marks use these steps, which were checked for
# colour-blind separation and contrast against SURFACE.
_MARKS = {
    "#ff9933": "#e07b1f", "#4ade80": "#1fa574", "#fbbf24": "#9085e9", "#60a5fa": "#3b8fe8",
    "rgba(255,153,51,": "rgba(224,123,31,", "rgba(74,222,128,": "rgba(31,165,116,",
    "rgba(255,255,255,0.15)": "#4a4740", "rgba(255,255,255,0.2)": "#4a4740",
}


_WORDS = {"tejas": "TEJAS", "amca": "AMCA", "brahmos": "BRAHMOS", "akash": "AKASH", "lander": "VIKRAM", "capsule": "GAGANYAAN",
          "pslv": "PSLV", "lvm3": "LVM3", "agnibaan": "AGNIBAAN", "vikram1": "VIKRAM-1", "satellite": "ORBIT"}

# Menu: group -> (page, label, curtain word, photo, has 3D stage)
_MENU = {
    "Defence": [("HAL Tejas Mk1A", "Tejas", "TEJAS", "tejas", 1), ("BrahMos Missile", "BrahMos", "BRAHMOS", "brahmos", 1),
                ("AMCA Stealth Fighter", "AMCA", "AMCA", "amca", 1), ("Akash Missile", "Akash", "AKASH", "akash", 1)],
    "ISRO": [("Chandrayaan 3", "Chandrayaan 3", "MOON", "lander", 1), ("Gaganyaan Re-entry", "Gaganyaan", "GAGANYAAN", "capsule", 1),
             ("PSLV-XL", "PSLV-XL", "PSLV", "pslv", 1), ("GSLV Mk III (LVM3)", "LVM3", "LVM3", "lvm3", 1),
             ("Live Satellite Tracker", "Live satellites", "LIVE", "globe", 1)],
    "Private space": [("Agnikul Cosmos — Agnibaan", "Agnibaan", "AGNIBAAN", "agnibaan", 1), ("Skyroot — Vikram-1", "Vikram-1", "VIKRAM-1", "vikram1", 1)],
    "Explore": [("Home", "Home", "VAJRA", "tejas", 1), ("Compare Platforms", "Compare", "COMPARE", "amca", 0), ("Satellite Orbit Visualizer", "Orbit lab", "ORBIT", "satellite", 1),
                ("Mission Challenge Lab", "Mission lab", "MISSION", "capsule", 0), ("Mathematical Models", "The maths", "MATHS", "globe", 0), ("About VAJRA", "About", "ABOUT", "tejas", 0)],
}
_PAGES = [item[0] for items in _MENU.values() for item in items]
_NO_CONTROLS = {"Home", "Mathematical Models", "Compare Platforms", "Mission Challenge Lab", "About VAJRA"}


def _read(name):
    return (Path(__file__).parent / "ui" / name).read_text(encoding="utf-8")


def _face(family, file, weight):
    data = base64.b64encode((_DIST / file).read_bytes()).decode()
    return f'@font-face{{font-family:"{family}";src:url(data:font/woff2;base64,{data}) format("woff2");font-weight:{weight};font-display:swap}}'


@st.cache_data(show_spinner=False)
def _page_css():
    return "<style>" + _face("Vajra Display", "vajra-display.woff2", "900") + _face("Archivo", "archivo.woff2", "100 900") + _read("page.css") + "</style>"


def shell():
    """Styles, top bar, full-screen menu and page curtain. Returns the page to draw."""
    st.session_state["_charts"] = {}
    st.markdown(_page_css(), unsafe_allow_html=True)
    page = getattr(st.session_state.get("vajra_shell"), "page", None)
    page = page if page in _PAGES else "Home"
    groups = [{"name": name, "items": [dict(zip(("page", "label", "word", "img", "stage"), item)) for item in items]} for name, items in _MENU.items()]
    _shell(key="vajra_shell", data={"page": page, "groups": groups, "controls": page not in _NO_CONTROLS}, on_page_change=lambda: None)
    if page in _NO_CONTROLS and page != "Home":
        st.markdown('<div class="page-top"></div>', unsafe_allow_html=True)
    return page


def home(flight):
    """Full-screen opening page. The camera follows the scroll; every number comes from `flight`, worked out in Python."""
    fleet = [{"page": p, "label": label, "img": img, "group": g} for g, items in _MENU.items() if g != "Explore" for p, label, _, img, _ in items if img != "globe"]
    if _home:
        _home(flight=flight, fleet=fleet, key="vajra_home", default=None)


def hangar(model, title, subtitle, mach=None, sats=None):
    """Real-time 3D model: clear coat paint, planar reflections and motion blur."""
    if _viewer is None:
        return
    args = {"model": model, "title": title, "subtitle": subtitle, "word": _WORDS.get(model, "")}
    if mach is not None:
        args["mach"] = float(mach)
    if sats is not None:
        args["sats"] = sats
    _viewer(**args, key=f"hangar_{model}", default=None)


def _mark(color):
    if isinstance(color, str):
        for old, new in _MARKS.items():
            if color.startswith(old):
                return new + color[len(old):]
        return color
    if isinstance(color, (list, tuple)):
        return [_mark(c) for c in color]
    return color


def _rgba(hex_color, alpha):
    r, g, b = (int(hex_color[i:i + 2], 16) for i in (1, 3, 5))
    return f"rgba({r},{g},{b},{alpha})"


def _is_curve(t):
    """A line that is a function of x, as opposed to an orbit, outline or marker."""
    if t.type != "scatter" or t.mode != "lines" or t.x is None or len(t.x) < 3:
        return False
    try:
        return bool(np.all(np.diff(np.asarray(t.x, dtype=float)) >= 0))
    except (TypeError, ValueError):
        return False


def _polish(fig):
    curves = [t for t in fig.data if _is_curve(t)]
    lines = [t for t in fig.data if t.type == "scatter" and t.mode and "lines" in t.mode]
    for t in fig.data:
        if t.type in ("scatter", "scatterpolar") and t.line.color:
            t.line.color = _mark(t.line.color)
            t.line.width = max(t.line.width or 2, 2) if t.line.dash in (None, "solid") else t.line.width
            if t.fillcolor:
                t.fillcolor = _mark(t.fillcolor)
        if t.type in ("scatter", "scattergeo", "bar") and t.marker.color is not None:
            t.marker.color = _mark(t.marker.color)
            if t.marker.colorscale:
                t.marker.colorscale = [[p, _mark(c)] for p, c in t.marker.colorscale]
        if t.type in ("scatter", "scattergeo") and t.mode and "markers" in t.mode:
            t.marker.line = dict(width=2, color=SURFACE)
        if t.type == "pie":
            t.marker.colors = _mark(list(t.marker.colors))
            t.marker.line = dict(width=2, color=SURFACE)
        if t.type == "bar":
            t.marker.line = dict(width=0)
            t.cliponaxis = False
            if t.textposition == "inside":
                t.textposition = "auto"
            t.constraintext, t.textangle = "none", 0
            t.outsidetextfont = dict(color=INK, size=12)

    # A lone curve that really starts near zero gets a gradient down to its baseline.
    if len(lines) == 1 and curves:
        t, y = curves[0], np.asarray(curves[0].y, dtype=float)
        lo, hi = np.nanmin(y), np.nanmax(y)
        if lo >= 0 and lo < 0.2 * hi and (t.fill in (None, "none", "tozeroy")) and str(t.line.color).startswith("#"):
            t.fill, t.fillcolor = "tozeroy", None
            t.fillgradient = dict(type="vertical", colorscale=[[0, _rgba(t.line.color, 0)], [1, _rgba(t.line.color, 0.38)]])

    has_title = bool(fig.layout.title.text)
    named = [t for t in fig.data if t.showlegend is not False and t.name]
    legend = fig.layout.showlegend is not False and len(named) > 1
    pie = fig.data[0].type == "pie"
    low = pie or len(named) > 3  # long legends go under the plot, clear of the title
    top = (52 if has_title else 18) + (30 if legend and not low else 0)
    fig.update_layout(
        paper_bgcolor=SURFACE, plot_bgcolor="rgba(0,0,0,0)", showlegend=legend or pie,
        font=dict(family="Archivo, Segoe UI, sans-serif", color=INK_2, size=12),
        margin=dict(l=16, r=24, t=top, b=16), bargap=0.34, barcornerradius=4,
        legend=dict(orientation="h", x=0, xanchor="left", y=-0.13 if low else 1.01, yanchor="top" if low else "bottom", bgcolor="rgba(0,0,0,0)",
                    borderwidth=0, font=dict(color=INK_2, size=12, family="Archivo, sans-serif")),
        hoverlabel=dict(bgcolor="#23272c", bordercolor="#55524b",
                        font=dict(color=INK, size=13, family="Archivo, sans-serif")),
    )
    if has_title:
        fig.update_layout(title=dict(x=0, xref="container", xanchor="left", y=1, yref="container", yanchor="top",
                                     pad=dict(l=18, t=18), font=dict(size=15, color=INK, family="Archivo, sans-serif", weight=700)))
    axis = dict(gridcolor=GRID, zerolinecolor="rgba(246,241,231,0.24)", zerolinewidth=1, color=INK_2, automargin=True,
                tickfont=dict(size=12, color=INK_2, family="Archivo, sans-serif"), title_font=dict(size=12, color=INK_2), title_standoff=10)
    fig.update_xaxes(**axis)
    fig.update_yaxes(**axis)
    bars = [t for t in fig.data if t.type == "bar"]
    if bars:  # grid only along the value axis, and room for the labels at the bar ends
        horizontal = bars[0].orientation == "h"
        (fig.update_yaxes if horizontal else fig.update_xaxes)(showgrid=False)
        if horizontal:
            fig.update_layout(margin_r=84)
        else:
            fig.update_yaxes(rangemode="tozero")
    if curves and len(curves) == len(lines):
        fig.update_layout(hovermode="x")
        fig.update_xaxes(showspikes=True, spikemode="across", spikethickness=1, spikedash="solid", spikecolor="rgba(238,243,248,0.35)")
        for t in curves:
            if t.hovertemplate is None and t.hoverinfo != "skip":
                t.hovertemplate = "%{y:,.4~g}<extra></extra>" if len(curves) == 1 else "%{fullData.name}: %{y:,.4~g}<extra></extra>"
    for a in fig.layout.annotations:
        a.font.size = max(a.font.size or 11, 11)
        a.font.family = "Archivo, sans-serif"
        a.font.color = INK if a.font.color in ("#7a8ba4", None) else a.font.color
    if any(t.type == "scatterpolar" for t in fig.data):
        fig.update_layout(margin=dict(l=40, r=40, b=40), polar=dict(
            bgcolor="rgba(0,0,0,0)", radialaxis=dict(gridcolor=GRID, color=INK_2, tickfont_size=11),
            angularaxis=dict(gridcolor=GRID, color=INK_2, tickfont_size=12)))
    if any(t.type == "scattergeo" for t in fig.data):
        fig.update_layout(margin=dict(l=0, r=0, b=0))


_chart = st.components.v2.component("vajra_chart", css=_read("chart.css"), js=_read("chart.js"), isolate_styles=False)


def _nums(v):
    """Plain numbers rounded to six figures, thinned so no line sends more than about 700 points."""
    out = [None if x is None or not np.isfinite(float(x)) else float(f"{float(x):.6g}") for x in v]
    step = max(1, len(out) // 700)
    return out if step == 1 else out[::step] + ([] if (len(out) - 1) % step == 0 else out[-1:])


def _seq(v):
    return list(v) if v is not None else []


def _opaque(color):
    """Faint lines tuned for the old background need a little more strength on the chart surface."""
    return "rgba(246,241,231,0.45)" if isinstance(color, str) and color.startswith("rgba(255,255,255") else color


def _axis(axis):
    return {"title": (axis.title.text or "").replace("—", "-"), "log": axis.type == "log", "range": [float(v) for v in axis.range] if axis.range else None,
            "hide": axis.showticklabels is False or axis.visible is False, "rev": axis.autorange == "reversed"}


def _spec(fig, kind):
    """Describe a figure for ui/chart.js, which does all the drawing."""
    lay, first = fig.layout, fig.data[0].type
    spec = {"title": re.sub("<[^>]+>", "", lay.title.text or "").replace("—", "-"), "kind": kind, "height": int(lay.height or 450), "key": [], "s": []}
    names = [t for t in fig.data if t.name and t.showlegend is not False]
    if len(names) > 1:
        for t in names:
            line = t.type == "scatterpolar" or (t.type == "scatter" and "lines" in (t.mode or ""))
            color = t.line.color if line else t.marker.color
            spec["key"].append({"n": t.name, "c": _opaque(color if isinstance(color, str) else _MARKS["#ff9933"]), "m": "" if line else "box" if t.type == "bar" else "dot"})
    if first == "pie":
        t = fig.data[0]
        spec["s"] = [{"l": _seq(t.labels), "v": [int(v) for v in t["values"]], "c": _seq(t.marker.colors)}]
        spec["key"] = [{"n": n, "c": c, "m": "box"} for n, c in zip(t.labels, t.marker.colors)]
        return spec | {"t": "ring"}
    if first == "scattergeo":
        spec["s"] = [{"n": t.name, "lon": _nums(t.lon), "lat": _nums(t.lat), "tip": _seq(t.text), "c": t.marker.color, "size": t.marker.size or 8, "sym": t.marker.symbol or "circle"} for t in fig.data]
        return spec | {"t": "map", "land": _land()}
    if first == "scatterpolar":
        spec["s"] = [{"n": t.name, "r": _nums(t.r), "a": _nums(t.theta), "c": t.line.color, "w": t.line.width or 2, "fc": t.fillcolor} for t in fig.data]
        ang = lay.polar.angularaxis
        return spec | {"t": "polar", "p": {"rot": ang.rotation or 0, "cw": ang.direction == "clockwise", "log": lay.polar.radialaxis.type == "log"}}

    x, y = _axis(lay.xaxis), _axis(lay.yaxis)
    spec |= {"t": "xy", "x": x, "y": y, "equal": bool(lay.xaxis.scaleanchor or lay.yaxis.scaleanchor), "over": lay.barmode == "overlay", "h": [], "v": [], "r": [], "n": [], "swap": False}
    for t in fig.data:
        if t.type == "bar":
            flat = t.orientation == "h"
            spec["s"].append({"t": "bar", "h": flat, "n": t.name or "", "x": _nums(t.x) if flat else _seq(t.x), "y": _seq(t.y) if flat else _nums(t.y),
                              "c": [_opaque(c) for c in t.marker.color] if isinstance(t.marker.color, (list, tuple)) else _opaque(t.marker.color), "text": [str(v) for v in _seq(t.text)] or None})
            continue
        mode, fill = t.mode or "lines", {"tozeroy": "y", "tozerox": "x", "tonexty": "next", "toself": "self"}.get(t.fill, "")
        tip = t.hovertext if t.hovertext is not None else None
        color = t.marker.color if t.marker.color is not None else t.line.color
        spec["s"].append({"t": "line", "n": t.name or "", "x": _nums(t.x), "y": _nums(t.y), "line": "lines" in mode, "dots": "markers" in mode, "fill": fill, "fc": t.fillcolor, "curve": _is_curve(t),
                          "c": _opaque(t.line.color) or "#e07b1f", "w": t.line.width or 2, "dash": "" if t.line.dash in (None, "solid") else t.line.dash, "mc": color if isinstance(color, str) else _seq(color) or "#e07b1f",
                          "size": float(t.marker.size or 10) if not isinstance(t.marker.size, (list, tuple)) else 10, "sym": t.marker.symbol or "circle", "text": [t.text] * len(t.x) if isinstance(t.text, str) else _seq(t.text) or None,
                          "tp": t.textposition or "", "tip": [tip] * len(t.x) if isinstance(tip, str) else _seq(tip) or None, "mute": t.hoverinfo == "skip"})
    main = spec["s"][0]
    spec["swap"] = main["t"] == "line" and not main["curve"] and bool(np.all(np.diff([v for v in main["y"] if v is not None]) >= 0)) and not spec["equal"]
    if spec["swap"]:
        main["curve"] = True
    labels = list(lay.annotations)

    def label(match):
        for a in labels:
            if match(a):
                labels.remove(a)
                return a.text
        return ""

    for sh in lay.shapes:
        if sh.type == "rect":
            spec["r"].append({"x0": float(sh.x0), "x1": float(sh.x1), "c": sh.fillcolor, "label": label(lambda a: "domain" in str(a.yref) and a.x is not None and sh.x0 <= a.x <= sh.x1)})
        elif sh.x0 == sh.x1:
            spec["v"].append({"x": float(sh.x0), "c": _opaque(sh.line.color), "dash": sh.line.dash, "label": label(lambda a: "domain" in str(a.yref) and a.x == sh.x0)})
        else:
            spec["h"].append({"y": float(sh.y0), "c": _opaque(sh.line.color), "dash": sh.line.dash, "label": label(lambda a: "domain" in str(a.xref) and a.y == sh.y0)})
    for a in labels:
        dx, dy = "domain" in str(a.xref) or a.xref == "paper", "domain" in str(a.yref) or a.yref == "paper"
        spec["n"].append({"x": float(a.x or 0), "y": float(a.y or 0), "dx": dx, "dy": dy, "t": a.text, "arrow": a.showarrow is not False, "ax": float(a.ax if a.ax is not None else -10), "ay": float(a.ay if a.ay is not None else -30)})
    return spec


@st.cache_data(show_spinner=False)
def _land():
    return json.loads(_read("land.json"))


def _place(name, spec):
    """Mount a drawing under a key that stays the same while sliders move, so it can bend instead of starting again."""
    seen = st.session_state.setdefault("_charts", {})
    seen[name] = seen.get(name, 0) + 1
    _chart(key=f"chart-{name}-{seen[name]}", data=spec)


def show_chart(fig, kind="Calculated"):
    """Draw a figure in the house style. `kind` tells the reader where the numbers come from."""
    _polish(fig)
    spec = _spec(fig, kind)
    name = "-".join([spec["t"], (spec.get("x") or {}).get("title", ""), (spec.get("y") or {}).get("title", ""), *[str(s.get("n", "")) for s in spec["s"]][:1]])
    _place(re.sub(r"[^a-z]+", "-", name.lower()).strip("-"), spec)


def show_cone(mach):
    """Side view of the sound around the jet, with the cone at its real half-angle above Mach 1."""
    _place("cone", {"t": "cone", "title": "Shock cone from the side" if mach >= 1 else "Sound around the jet", "kind": "Calculated", "height": 500, "key": [], "s": [], "mach": float(mach), "angle": round(float(np.degrees(np.arcsin(1 / max(mach, 1)))), 2)})


_deck = st.components.v2.component("vajra_deck", css=_read("deck.css"), js=_read("deck.js"), isolate_styles=False)


def flight_deck(readings, sliders):
    """Instruments for the Tejas. Moving a lever writes to the sidebar slider of the same name, so there is one set of values."""
    def moved(name):
        value = getattr(st.session_state.get("tejas-deck"), name, None)
        if value is not None:
            st.session_state[sliders[name]] = type(readings[name])(value)

    _deck(key="tejas-deck", data=readings, on_mach_change=lambda: moved("mach"), on_alt_change=lambda: moved("alt"))
