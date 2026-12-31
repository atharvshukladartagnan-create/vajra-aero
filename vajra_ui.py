"""Shared visuals for VAJRA: the 3D hangar viewer and one house style for every chart."""
from pathlib import Path

import numpy as np
import pandas  # noqa: F401  load fully now: plotly can otherwise see it half-imported when two visitors arrive on a cold server
import plotly.graph_objects as go
import streamlit as st
import streamlit.components.v1 as components

_DIST = Path(__file__).parent / "hangar" / "dist"
_viewer = components.declare_component("vajra_hangar", path=str(_DIST)) if (_DIST / "hangar.js").exists() else None

SURFACE = "#0b1626"
INK, INK_2 = "#eef3f8", "#a9b8cb"
GRID = "rgba(169,184,203,0.10)"
# Page accents are tuned for text. Marks use these steps, which were checked for
# colour-blind separation and contrast against SURFACE.
_MARKS = {
    "#ff9933": "#e07b1f", "#4ade80": "#1fa574", "#fbbf24": "#9085e9", "#60a5fa": "#3b8fe8",
    "rgba(255,153,51,": "rgba(224,123,31,", "rgba(74,222,128,": "rgba(31,165,116,",
    "rgba(255,255,255,0.15)": "#33445c", "rgba(255,255,255,0.2)": "#33445c",
}


def hangar(model, title, subtitle, mach=None, sats=None):
    """Real-time 3D model: clear coat paint, planar reflections and motion blur."""
    if _viewer is None:
        return
    args = {"model": model, "title": title, "subtitle": subtitle}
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
        hoverlabel=dict(bgcolor="#16273f", bordercolor="#33496a",
                        font=dict(color=INK, size=13, family="Archivo, sans-serif")),
    )
    if has_title:
        fig.update_layout(title=dict(x=0, xref="container", xanchor="left", y=1, yref="container", yanchor="top",
                                     pad=dict(l=18, t=18), font=dict(size=15, color=INK, family="Archivo, sans-serif", weight=700)))
    axis = dict(gridcolor=GRID, zerolinecolor="rgba(169,184,203,0.22)", zerolinewidth=1, color=INK_2, automargin=True,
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


def show_chart(fig):
    """Draw a figure in the house style. PNG export from the toolbar is 3x resolution."""
    _polish(fig)
    config = {"displaylogo": False, "modeBarButtonsToRemove": ["select2d", "lasso2d", "autoScale2d"],
              "toImageButtonOptions": {"format": "png", "scale": 3, "filename": "vajra-chart"}}
    st.plotly_chart(fig, use_container_width=True, theme=None, config=config)
