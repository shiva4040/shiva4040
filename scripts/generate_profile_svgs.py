#!/usr/bin/env python3
"""Generate 3D isometric and fluid plasma/fusion SVG assets for shiva4040's GitHub profile."""

from __future__ import annotations

import html
import json
import math
import os
import sys
import urllib.request
from pathlib import Path

USERNAME = os.environ.get("GITHUB_USERNAME", "shiva4040")
REPO_ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = REPO_ROOT / "assets"

GRAPHQL_QUERY = """
query($login: String!) {
  user(login: $login) {
    name
    login
    bio
    websiteUrl
    followers { totalCount }
    following { totalCount }
    repositories(first: 30, privacy: PUBLIC, orderBy: {field: UPDATED_AT, direction: DESC}) {
      totalCount
      nodes {
        name
        description
        url
        stargazerCount
        forkCount
        primaryLanguage { name color }
        languages(first: 6, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name color } }
        }
      }
    }
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
            color
          }
        }
      }
    }
  }
}
"""


def fetch_profile_data(local_json: Path | None = None) -> dict:
    """Load GitHub GraphQL user data from a local JSON file or the live GitHub GraphQL API."""
    if local_json and local_json.exists():
        with local_json.open("r", encoding="utf-8-sig") as fh:
            payload = json.load(fh)
        return payload["data"]["user"]

    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not token:
        raise RuntimeError("Missing GITHUB_TOKEN/GH_TOKEN and no local JSON snapshot provided.")

    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=json.dumps({"query": GRAPHQL_QUERY, "variables": {"login": USERNAME}}).encode("utf-8"),
        headers={
            "Authorization": f"bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "shiva4040-profile-generator",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    if "errors" in payload:
        raise RuntimeError(f"GitHub GraphQL error: {payload['errors']}")
    return payload["data"]["user"]


def compute_metrics(user: dict) -> dict:
    """Compute contribution totals, active days, streaks, peak day, and top languages."""
    cal = user["contributionsCollection"]["contributionCalendar"]
    weeks = cal["weeks"]
    days = [day for week in weeks for day in week["contributionDays"]]

    active_days = sum(1 for d in days if d["contributionCount"] > 0)
    peak_day = max(days, key=lambda d: d["contributionCount"]) if days else {"contributionCount": 0, "date": ""}

    longest_streak = 0
    running = 0
    for d in days:
        if d["contributionCount"] > 0:
            running += 1
            longest_streak = max(longest_streak, running)
        else:
            running = 0

    current_streak = 0
    for d in reversed(days):
        if d["contributionCount"] > 0:
            current_streak += 1
        elif current_streak > 0:
            break

    lang_totals: dict[str, list] = {}
    for repo in user["repositories"]["nodes"]:
        for edge in repo["languages"]["edges"]:
            name = edge["node"]["name"]
            color = edge["node"]["color"] or "#22d3ee"
            if name not in lang_totals:
                lang_totals[name] = [0, color]
            lang_totals[name][0] += edge["size"]

    total_bytes = sum(v[0] for v in lang_totals.values()) or 1
    top_langs = [
        {"name": name, "pct": size * 100.0 / total_bytes, "color": color}
        for name, (size, color) in sorted(lang_totals.items(), key=lambda kv: -kv[1][0])[:6]
    ]

    return {
        "name": user.get("name") or USERNAME,
        "login": user.get("login") or USERNAME,
        "followers": user["followers"]["totalCount"],
        "public_repos": user["repositories"]["totalCount"],
        "total_contributions": cal["totalContributions"],
        "active_days": active_days,
        "longest_streak": longest_streak,
        "current_streak": current_streak,
        "peak_count": peak_day["contributionCount"],
        "peak_date": peak_day["date"],
        "weeks": weeks,
        "top_langs": top_langs,
        "repos": user["repositories"]["nodes"],
    }


def generate_hero_svg(metrics: dict) -> str:
    """Build the fluid plasma fusion + 3D isometric polyhedron hero banner."""
    name = html.escape(metrics["name"].upper())
    login = html.escape(metrics["login"])
    contribs = metrics["total_contributions"]
    streak = metrics["longest_streak"]
    repos = metrics["public_repos"]

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360" width="960" height="360" role="img" aria-label="Shiva 3D Fluid Plasma Profile Hero">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050814"/>
      <stop offset="50%" stop-color="#090f24"/>
      <stop offset="100%" stop-color="#050b18"/>
    </linearGradient>
    <linearGradient id="glassBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.55"/>
      <stop offset="50%" stop-color="#8b5cf6" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.55"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="45%" stop-color="#67e8f9"/>
      <stop offset="100%" stop-color="#c4b5fd"/>
    </linearGradient>
    <linearGradient id="wave1Grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#8b5cf6" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.28"/>
    </linearGradient>
    <linearGradient id="wave2Grad" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#06b6d4" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#4338ca" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="cubeRight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#34d399" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#0f766e" stop-opacity="0.86"/>
    </linearGradient>
    <radialGradient id="plasmaCyan" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="plasmaViolet" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="plasmaEmerald" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
    </radialGradient>
    <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <clipPath id="cardClip">
      <rect x="14" y="14" width="932" height="332" rx="22"/>
    </clipPath>
    <style>
      .orb1 {{ animation: floatOrb1 11s ease-in-out infinite; }}
      .orb2 {{ animation: floatOrb2 14s ease-in-out infinite; }}
      .orb3 {{ animation: floatOrb3 13s ease-in-out infinite; }}
      .levitate {{ animation: levitate 5.5s ease-in-out infinite; }}
      .spinSlow {{ transform-origin: 760px 180px; animation: spinOrbit 18s linear infinite; }}
      .spinRev {{ transform-origin: 760px 180px; animation: spinOrbitRev 13s linear infinite; }}
      .pulseBeacon {{ animation: beacon 2.4s ease-in-out infinite; }}
      @keyframes floatOrb1 {{
        0%, 100% {{ transform: translate(0px, 0px) scale(1); }}
        50% {{ transform: translate(48px, 26px) scale(1.12); }}
      }}
      @keyframes floatOrb2 {{
        0%, 100% {{ transform: translate(0px, 0px) scale(1); }}
        50% {{ transform: translate(-52px, -28px) scale(1.14); }}
      }}
      @keyframes floatOrb3 {{
        0%, 100% {{ transform: translate(0px, 0px) scale(1); }}
        50% {{ transform: translate(30px, -32px) scale(1.08); }}
      }}
      @keyframes levitate {{
        0%, 100% {{ transform: translateY(0px); }}
        50% {{ transform: translateY(-10px); }}
      }}
      @keyframes spinOrbit {{
        0% {{ transform: rotate(0deg); }}
        100% {{ transform: rotate(360deg); }}
      }}
      @keyframes spinOrbitRev {{
        0% {{ transform: rotate(360deg); }}
        100% {{ transform: rotate(0deg); }}
      }}
      @keyframes beacon {{
        0%, 100% {{ opacity: 1; r: 4; }}
        50% {{ opacity: 0.45; r: 6; }}
      }}
    </style>
  </defs>

  <!-- Outer Canvas -->
  <rect width="960" height="360" rx="24" fill="#03050c"/>

  <!-- Clipped Glass Card -->
  <g clip-path="url(#cardClip)">
    <rect x="14" y="14" width="932" height="332" fill="url(#bgGrad)"/>

    <!-- Subtle Perspective Grid -->
    <g stroke="#38bdf8" stroke-opacity="0.06" stroke-width="1">
      <line x1="0" y1="90" x2="960" y2="90"/>
      <line x1="0" y1="160" x2="960" y2="160"/>
      <line x1="0" y1="230" x2="960" y2="230"/>
      <line x1="0" y1="300" x2="960" y2="300"/>
      <line x1="160" y1="14" x2="160" y2="346"/>
      <line x1="320" y1="14" x2="320" y2="346"/>
      <line x1="480" y1="14" x2="480" y2="346"/>
      <line x1="640" y1="14" x2="640" y2="346"/>
      <line x1="800" y1="14" x2="800" y2="346"/>
    </g>

    <!-- Fluid Plasma Aurora Orbs -->
    <g filter="url(#softBlur)">
      <circle class="orb1" cx="190" cy="110" r="150" fill="url(#plasmaCyan)"/>
      <circle class="orb2" cx="730" cy="185" r="185" fill="url(#plasmaViolet)"/>
      <circle class="orb3" cx="460" cy="295" r="145" fill="url(#plasmaEmerald)"/>
    </g>

    <!-- Fluid Morphing Plasma Waves -->
    <path fill="url(#wave1Grad)">
      <animate attributeName="d" dur="9s" repeatCount="indefinite"
        values="M 14 275 C 190 220, 340 315, 530 260 C 710 205, 820 290, 946 245 L 946 346 L 14 346 Z;
                M 14 255 C 210 305, 360 215, 545 275 C 720 325, 840 225, 946 265 L 946 346 L 14 346 Z;
                M 14 275 C 190 220, 340 315, 530 260 C 710 205, 820 290, 946 245 L 946 346 L 14 346 Z"/>
    </path>
    <path fill="url(#wave2Grad)">
      <animate attributeName="d" dur="12s" repeatCount="indefinite"
        values="M 14 295 C 220 330, 410 245, 610 290 C 770 325, 860 250, 946 285 L 946 346 L 14 346 Z;
                M 14 280 C 200 240, 420 325, 600 265 C 760 220, 865 310, 946 260 L 946 346 L 14 346 Z;
                M 14 295 C 220 330, 410 245, 610 290 C 770 325, 860 250, 946 285 L 946 346 L 14 346 Z"/>
    </path>

    <!-- Frosted Glass Header Pill -->
    <g transform="translate(52, 48)">
      <rect x="0" y="0" width="286" height="30" rx="15" fill="#0f172a" fill-opacity="0.72" stroke="#22d3ee" stroke-opacity="0.38"/>
      <circle class="pulseBeacon" cx="18" cy="15" r="4" fill="#34d399" filter="url(#glow)"/>
      <text x="32" y="19" fill="#cbd5e1" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11.5" letter-spacing="1.2">FUSION CORE // ONLINE · @{login}</text>
    </g>

    <!-- Main Identity Typography -->
    <text x="52" y="138" fill="url(#titleGrad)" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif" font-size="56" font-weight="800" letter-spacing="-1.5">{name}</text>
    <text x="54" y="172" fill="#94a3b8" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif" font-size="17" font-weight="500">
      Applied AI Researcher · Affective Computing · Full-Stack Systems
    </text>
    <text x="54" y="200" fill="#64748b" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13">
      Perception → Meaning → Action  //  shiva404.in
    </text>

    <!-- Glassmorphic Live Metric Pills -->
    <g transform="translate(52, 232)">
      <rect x="0" y="0" width="150" height="62" rx="14" fill="#0f172a" fill-opacity="0.68" stroke="#22d3ee" stroke-opacity="0.32"/>
      <text x="16" y="24" fill="#64748b" font-family="ui-monospace, monospace" font-size="10.5" letter-spacing="1">CONTRIBUTIONS</text>
      <text x="16" y="48" fill="#67e8f9" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="700">{contribs}</text>

      <rect x="164" y="0" width="150" height="62" rx="14" fill="#0f172a" fill-opacity="0.68" stroke="#8b5cf6" stroke-opacity="0.35"/>
      <text x="180" y="24" fill="#64748b" font-family="ui-monospace, monospace" font-size="10.5" letter-spacing="1">PEAK STREAK</text>
      <text x="180" y="48" fill="#c4b5fd" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="700">{streak} days</text>

      <rect x="328" y="0" width="150" height="62" rx="14" fill="#0f172a" fill-opacity="0.68" stroke="#34d399" stroke-opacity="0.35"/>
      <text x="344" y="24" fill="#64748b" font-family="ui-monospace, monospace" font-size="10.5" letter-spacing="1">PUBLIC REPOS</text>
      <text x="344" y="48" fill="#6ee7b7" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="700">{repos}</text>
    </g>

    <!-- Right-Side 3D Isometric Prism + Plasma Orbitals -->
    <g transform="translate(0, 0)">
      <!-- Outer Orbital Rings -->
      <g class="spinSlow">
        <ellipse cx="760" cy="180" rx="118" ry="44" fill="none" stroke="#22d3ee" stroke-opacity="0.4" stroke-width="1.4" stroke-dasharray="7 5" transform="rotate(-24 760 180)"/>
        <circle cx="878" cy="180" r="4.5" fill="#67e8f9" filter="url(#glow)" transform="rotate(-24 760 180)"/>
      </g>
      <g class="spinRev">
        <ellipse cx="760" cy="180" rx="108" ry="38" fill="none" stroke="#a78bfa" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="4 6" transform="rotate(28 760 180)"/>
        <circle cx="652" cy="180" r="4" fill="#c4b5fd" filter="url(#glow)" transform="rotate(28 760 180)"/>
      </g>

      <!-- Levitating 3D Isometric Glass Cube + Inner Core -->
      <g class="levitate">
        <!-- Base Shadow -->
        <ellipse cx="760" cy="276" rx="52" ry="13" fill="#22d3ee" fill-opacity="0.16" filter="url(#glow)"/>

        <!-- Outer Wireframe Cage -->
        <g stroke="#67e8f9" stroke-opacity="0.48" stroke-width="1.2" fill="none">
          <polygon points="760,92 832,134 760,176 688,134"/>
          <polygon points="760,260 832,218 832,134 760,176"/>
          <polygon points="760,260 688,218 688,134 760,176"/>
        </g>

        <!-- Solid 3D Inner Isometric Core -->
        <g filter="url(#glow)">
          <!-- Top Face -->
          <polygon points="760,118 808,146 760,174 712,146" fill="url(#cubeTop)" stroke="#e0f2fe" stroke-opacity="0.7" stroke-width="1"/>
          <!-- Left Face -->
          <polygon points="712,146 760,174 760,232 712,204" fill="url(#cubeLeft)" stroke="#ddd6fe" stroke-opacity="0.5" stroke-width="1"/>
          <!-- Right Face -->
          <polygon points="808,146 760,174 760,232 808,204" fill="url(#cubeRight)" stroke="#a7f3d0" stroke-opacity="0.5" stroke-width="1"/>
        </g>

        <!-- Floating Energy Core Spark -->
        <circle cx="760" cy="174" r="5" fill="#ffffff" filter="url(#glow)">
          <animate attributeName="opacity" values="0.95;0.45;0.95" dur="2.2s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  </g>

  <!-- Luminous Glass Border -->
  <rect x="14" y="14" width="932" height="332" rx="22" fill="none" stroke="url(#glassBorder)" stroke-width="1.5"/>
</svg>
"""


def generate_contribution_city_svg(metrics: dict) -> str:
    """Build a 3D isometric contribution skyline SVG inspired by GitSkins Contribution City."""
    weeks = metrics["weeks"][-52:]  # last 52 weeks cleanly
    origin_x = 132.0
    origin_y = 214.0
    dx_week = 10.6
    dy_week = 4.6
    dx_day = 11.2
    dy_day = -5.2

    def color_for_count(count: int) -> tuple[str, str, str, bool]:
        if count == 0:
            return ("#162238", "#0d1526", "#111b2e", False)
        if count <= 2:
            return ("#2dd4bf", "#0f766e", "#115e59", False)
        if count <= 5:
            return ("#22d3ee", "#0284c7", "#0369a1", False)
        if count <= 10:
            return ("#818cf8", "#4f46e5", "#4338ca", True)
        return ("#f472b6", "#8b5cf6", "#6d28d9", True)

    # Isometric tile half-widths
    tw = 4.8
    th = 2.4

    # Draw ground shadow grid + isometric towers back-to-front:
    # Back-to-front order: week 0..51, day 6..0 (so nearer towers overlap farther ones cleanly)
    towers_svg: list[str] = []
    for w_idx, week in enumerate(weeks):
        days = week["contributionDays"]
        for d_idx in range(len(days) - 1, -1, -1):
            count = days[d_idx]["contributionCount"]
            cx = origin_x + w_idx * dx_week + d_idx * dx_day
            cy = origin_y + w_idx * dy_week + d_idx * dy_day

            height = 3.0 if count == 0 else min(86.0, 9.0 + math.sqrt(count) * 15.5)
            top_c, left_c, right_c, is_peak = color_for_count(count)

            # Base diamond points: (cx, cy-th), (cx+tw, cy), (cx, cy+th), (cx-tw, cy)
            # Top diamond shifted up by height
            ty = cy - height
            top_pts = f"{cx:.1f},{ty - th:.1f} {cx + tw:.1f},{ty:.1f} {cx:.1f},{ty + th:.1f} {cx - tw:.1f},{ty:.1f}"
            left_pts = f"{cx - tw:.1f},{ty:.1f} {cx:.1f},{ty + th:.1f} {cx:.1f},{cy + th:.1f} {cx - tw:.1f},{cy:.1f}"
            right_pts = f"{cx:.1f},{ty + th:.1f} {cx + tw:.1f},{ty:.1f} {cx + tw:.1f},{cy:.1f} {cx:.1f},{cy + th:.1f}"

            delay = (w_idx * 0.035 + (6 - d_idx) * 0.025)
            if count > 0:
                anim = (
                    f'<animateTransform attributeName="transform" type="translate" '
                    f'values="0,0; 0,-3.2; 0,0" dur="{2.8 + (w_idx % 5) * 0.4:.1f}s" '
                    f'begin="{delay:.2f}s" repeatCount="indefinite"/>'
                )
            else:
                anim = ""

            beacon = ""
            if is_peak:
                beacon = f'<circle cx="{cx:.1f}" cy="{ty - th - 3:.1f}" r="1.8" fill="#ffffff" opacity="0.85"/>'

            towers_svg.append(
                f'<g>{anim}'
                f'<polygon points="{left_pts}" fill="{left_c}" stroke="#020617" stroke-opacity="0.35" stroke-width="0.4"/>'
                f'<polygon points="{right_pts}" fill="{right_c}" stroke="#020617" stroke-opacity="0.35" stroke-width="0.4"/>'
                f'<polygon points="{top_pts}" fill="{top_c}" stroke="#ffffff" stroke-opacity="0.22" stroke-width="0.4"/>'
                f'{beacon}</g>'
            )

    towers_markup = "\n      ".join(towers_svg)

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 440" width="960" height="440" role="img" aria-label="3D Isometric Contribution City Skyline for shiva4040">
  <defs>
    <linearGradient id="cityBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050814"/>
      <stop offset="55%" stop-color="#081326"/>
      <stop offset="100%" stop-color="#060917"/>
    </linearGradient>
    <linearGradient id="cityBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.5"/>
      <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0.5"/>
    </linearGradient>
    <radialGradient id="cityAurora1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="#14b8a6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cityAurora2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <filter id="cityBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="28"/>
    </filter>
    <clipPath id="cityClip">
      <rect x="14" y="14" width="932" height="412" rx="22"/>
    </clipPath>
    <style>
      .drift1 {{ animation: driftA 12s ease-in-out infinite; }}
      .drift2 {{ animation: driftB 15s ease-in-out infinite; }}
      @keyframes driftA {{
        0%, 100% {{ transform: translate(0, 0); }}
        50% {{ transform: translate(40px, -20px); }}
      }}
      @keyframes driftB {{
        0%, 100% {{ transform: translate(0, 0); }}
        50% {{ transform: translate(-45px, 18px); }}
      }}
    </style>
  </defs>

  <rect width="960" height="440" rx="24" fill="#03050c"/>
  <g clip-path="url(#cityClip)">
    <rect x="14" y="14" width="932" height="412" fill="url(#cityBg)"/>

    <g filter="url(#cityBlur)">
      <circle class="drift1" cx="690" cy="270" r="190" fill="url(#cityAurora1)"/>
      <circle class="drift2" cx="260" cy="140" r="170" fill="url(#cityAurora2)"/>
    </g>

    <!-- Header HUD -->
    <g transform="translate(44, 42)">
      <text x="0" y="12" fill="#2dd4bf" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">3D CONTRIBUTION CITY // ISOMETRIC SKYLINE</text>
      <text x="0" y="42" fill="#f8fafc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="26" font-weight="800">{metrics['total_contributions']} contributions built this skyline</text>
      <text x="0" y="64" fill="#94a3b8" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5">Every tower is a day in the last 52 weeks — taller &amp; brighter towers mark high-velocity commit days.</text>
    </g>

    <!-- Legend Top Right -->
    <g transform="translate(690, 46)" font-family="ui-monospace, monospace" font-size="10.5" fill="#94a3b8">
      <rect x="0" y="0" width="224" height="32" rx="10" fill="#0f172a" fill-opacity="0.72" stroke="#334155" stroke-opacity="0.7"/>
      <text x="14" y="20">LOW</text>
      <rect x="46" y="10" width="12" height="12" rx="3" fill="#162238"/>
      <rect x="64" y="10" width="12" height="12" rx="3" fill="#2dd4bf"/>
      <rect x="82" y="10" width="12" height="12" rx="3" fill="#22d3ee"/>
      <rect x="100" y="10" width="12" height="12" rx="3" fill="#818cf8"/>
      <rect x="118" y="10" width="12" height="12" rx="3" fill="#f472b6"/>
      <text x="140" y="20">PEAK ({metrics['peak_count']}/day)</text>
    </g>

    <!-- 3D Isometric City Grid -->
    <g>
      {towers_markup}
    </g>

    <!-- Bottom Glass Stats Strip -->
    <g transform="translate(44, 356)">
      <rect x="0" y="0" width="206" height="48" rx="12" fill="#0f172a" fill-opacity="0.76" stroke="#2dd4bf" stroke-opacity="0.3"/>
      <text x="16" y="20" fill="#64748b" font-family="ui-monospace, monospace" font-size="10">ACTIVE DAYS</text>
      <text x="16" y="38" fill="#5eead4" font-family="-apple-system, sans-serif" font-size="16" font-weight="700">{metrics['active_days']} days</text>

      <rect x="222" y="0" width="206" height="48" rx="12" fill="#0f172a" fill-opacity="0.76" stroke="#38bdf8" stroke-opacity="0.3"/>
      <text x="238" y="20" fill="#64748b" font-family="ui-monospace, monospace" font-size="10">LONGEST STREAK</text>
      <text x="238" y="38" fill="#7dd3fc" font-family="-apple-system, sans-serif" font-size="16" font-weight="700">{metrics['longest_streak']} days</text>

      <rect x="444" y="0" width="206" height="48" rx="12" fill="#0f172a" fill-opacity="0.76" stroke="#8b5cf6" stroke-opacity="0.3"/>
      <text x="460" y="20" fill="#64748b" font-family="ui-monospace, monospace" font-size="10">BUSIEST DAY</text>
      <text x="460" y="38" fill="#c4b5fd" font-family="-apple-system, sans-serif" font-size="16" font-weight="700">{metrics['peak_count']} commits ({metrics['peak_date']})</text>

      <rect x="666" y="0" width="206" height="48" rx="12" fill="#0f172a" fill-opacity="0.76" stroke="#f472b6" stroke-opacity="0.3"/>
      <text x="682" y="20" fill="#64748b" font-family="ui-monospace, monospace" font-size="10">RENDERER</text>
      <text x="682" y="38" fill="#f9a8d4" font-family="-apple-system, sans-serif" font-size="16" font-weight="700">Live GraphQL 3D</text>
    </g>
  </g>
  <rect x="14" y="14" width="932" height="412" rx="22" fill="none" stroke="url(#cityBorder)" stroke-width="1.5"/>
</svg>
"""


def generate_repo_galaxy_svg(metrics: dict) -> str:
    """Build an animated Repo Galaxy & Language Plasma Fusion card inspired by GitSkins Repo Galaxy."""
    # Language bars
    lang_bars = []
    y_offset = 0
    for lang in metrics["top_langs"][:5]:
        name = html.escape(lang["name"])
        pct = lang["pct"]
        color = html.escape(lang["color"])
        bar_w = max(8.0, pct * 2.15)
        lang_bars.append(
            f'<g transform="translate(0, {y_offset})">'
            f'<circle cx="6" cy="10" r="4.5" fill="{color}"/>'
            f'<text x="18" y="14" fill="#e2e8f0" font-family="-apple-system, sans-serif" font-size="13" font-weight="600">{name}</text>'
            f'<text x="276" y="14" text-anchor="end" fill="#94a3b8" font-family="ui-monospace, monospace" font-size="12">{pct:.1f}%</text>'
            f'<rect x="18" y="22" width="258" height="6" rx="3" fill="#1e293b"/>'
            f'<rect x="18" y="22" width="{bar_w:.1f}" height="6" rx="3" fill="{color}">'
            f'<animate attributeName="width" from="0" to="{bar_w:.1f}" dur="1.4s" fill="freeze"/>'
            f'</rect>'
            f'</g>'
        )
        y_offset += 44

    # Curated flagship repos for orbital star nodes (well-spaced angles to prevent label overlap)
    preferred = [
        ("finAI", "#f1e05a", 92, 16, 7.5),
        ("previewmacos", "#3572A5", 148, 56, 8.2),
        ("AXION", "#38bdf8", 118, 138, 7.2),
        ("Task-scheduling", "#A97BFF", 162, 196, 7.8),
        ("Facelock", "#34d399", 96, 246, 6.8),
        ("MoodifyAI", "#f472b6", 154, 294, 7.6),
        ("MNIST-NumPy", "#fb923c", 136, -34, 6.8),
    ]
    cx, cy = 668, 212
    nodes_svg = []
    for idx, (rname, col, radius, angle_deg, size) in enumerate(preferred):
        rad = math.radians(angle_deg)
        nx = cx + radius * math.cos(rad)
        ny = cy + radius * 0.56 * math.sin(rad)
        dur = 18 + idx * 3
        nodes_svg.append(
            f'<g>'
            f'<line x1="{cx}" y1="{cy}" x2="{nx:.1f}" y2="{ny:.1f}" stroke="{col}" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 4"/>'
            f'<circle cx="{nx:.1f}" cy="{ny:.1f}" r="{size + 6:.1f}" fill="{col}" fill-opacity="0.18">'
            f'<animate attributeName="r" values="{size + 4:.1f};{size + 9:.1f};{size + 4:.1f}" dur="{2.5 + idx * 0.3:.1f}s" repeatCount="indefinite"/>'
            f'</circle>'
            f'<circle cx="{nx:.1f}" cy="{ny:.1f}" r="{size:.1f}" fill="{col}" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1"/>'
            f'<text x="{nx + size + 7:.1f}" y="{ny + 4:.1f}" fill="#e2e8f0" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600">{html.escape(rname)}</text>'
            f'</g>'
        )

    # Background starfield
    stars = []
    for i in range(42):
        sx = 380 + ((i * 137) % 540)
        sy = 34 + ((i * 89) % 340)
        sr = 0.8 + (i % 3) * 0.5
        stars.append(
            f'<circle cx="{sx}" cy="{sy}" r="{sr:.1f}" fill="#e2e8f0" opacity="{0.25 + (i % 4) * 0.16:.2f}">'
            f'<animate attributeName="opacity" values="0.15;0.75;0.15" dur="{2.2 + (i % 5) * 0.7:.1f}s" repeatCount="indefinite"/>'
            f'</circle>'
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" width="960" height="400" role="img" aria-label="Repo Galaxy and Language Fusion Telemetry">
  <defs>
    <linearGradient id="galBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050814"/>
      <stop offset="50%" stop-color="#0a1026"/>
      <stop offset="100%" stop-color="#060814"/>
    </linearGradient>
    <linearGradient id="galBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.52"/>
      <stop offset="50%" stop-color="#22d3ee" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#f472b6" stop-opacity="0.5"/>
    </linearGradient>
    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#8b5cf6" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="galClip">
      <rect x="14" y="14" width="932" height="372" rx="22"/>
    </clipPath>
    <style>
      .orbitRing1 {{ transform-origin: 668px 212px; animation: rotA 24s linear infinite; }}
      .orbitRing2 {{ transform-origin: 668px 212px; animation: rotB 32s linear infinite; }}
      @keyframes rotA {{ from {{ transform: rotate(0deg); }} to {{ transform: rotate(360deg); }} }}
      @keyframes rotB {{ from {{ transform: rotate(360deg); }} to {{ transform: rotate(0deg); }} }}
    </style>
  </defs>

  <rect width="960" height="400" rx="24" fill="#03050c"/>
  <g clip-path="url(#galClip)">
    <rect x="14" y="14" width="932" height="372" fill="url(#galBg)"/>

    <!-- Starfield -->
    {''.join(stars)}

    <!-- Core Galaxy Glow -->
    <circle cx="668" cy="212" r="175" fill="url(#coreGlow)"/>

    <!-- Rotating Elliptical Galaxy Orbits -->
    <g class="orbitRing1">
      <ellipse cx="668" cy="212" rx="170" ry="96" fill="none" stroke="#38bdf8" stroke-opacity="0.24" stroke-width="1.2" stroke-dasharray="6 6"/>
    </g>
    <g class="orbitRing2">
      <ellipse cx="668" cy="212" rx="112" ry="62" fill="none" stroke="#a855f7" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="4 5"/>
    </g>
    <ellipse cx="668" cy="212" rx="220" ry="126" fill="none" stroke="#34d399" stroke-opacity="0.14" stroke-width="1"/>

    <!-- Center Star -->
    <circle cx="668" cy="212" r="18" fill="#0f172a" stroke="#67e8f9" stroke-width="2"/>
    <circle cx="668" cy="212" r="9" fill="#67e8f9">
      <animate attributeName="r" values="7;10;7" dur="2.6s" repeatCount="indefinite"/>
    </circle>
    <text x="668" y="246" text-anchor="middle" fill="#cbd5e1" font-family="ui-monospace, monospace" font-size="11">@shiva4040</text>

    <!-- Repo Nodes -->
    {''.join(nodes_svg)}

    <!-- Left Glass Panel: Language Fusion Stack -->
    <rect x="38" y="38" width="322" height="324" rx="18" fill="#0b1224" fill-opacity="0.82" stroke="#334155" stroke-opacity="0.7"/>
    <text x="58" y="68" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.4">REPO GALAXY // LANGUAGE FUSION</text>
    <text x="58" y="96" fill="#f8fafc" font-family="-apple-system, sans-serif" font-size="22" font-weight="800">{metrics['public_repos']} Public Systems</text>
    <g transform="translate(58, 122)">
      {''.join(lang_bars)}
    </g>
  </g>
  <rect x="14" y="14" width="932" height="372" rx="22" fill="none" stroke="url(#galBorder)" stroke-width="1.5"/>
</svg>
"""


def generate_footer_wave_svg() -> str:
    """Build a fluid animated plasma wave footer."""
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 130" width="960" height="130" role="img" aria-label="Fluid Plasma Wave Footer">
  <defs>
    <linearGradient id="fw1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#8b5cf6" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="fw2" x1="100%" y1="0%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#06b6d4" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#f472b6" stop-opacity="0.25"/>
    </linearGradient>
    <clipPath id="footClip">
      <rect x="14" y="8" width="932" height="114" rx="20"/>
    </clipPath>
  </defs>
  <rect width="960" height="130" rx="22" fill="#03050c"/>
  <g clip-path="url(#footClip)">
    <rect x="14" y="8" width="932" height="114" fill="#060a18"/>
    <path fill="url(#fw1)">
      <animate attributeName="d" dur="8s" repeatCount="indefinite"
        values="M 14 72 C 180 34, 340 105, 520 62 C 690 22, 820 92, 946 54 L 946 122 L 14 122 Z;
                M 14 58 C 190 96, 360 28, 530 74 C 700 108, 830 34, 946 68 L 946 122 L 14 122 Z;
                M 14 72 C 180 34, 340 105, 520 62 C 690 22, 820 92, 946 54 L 946 122 L 14 122 Z"/>
    </path>
    <path fill="url(#fw2)">
      <animate attributeName="d" dur="11s" repeatCount="indefinite"
        values="M 14 84 C 210 108, 410 40, 610 82 C 760 110, 860 44, 946 78 L 946 122 L 14 122 Z;
                M 14 70 C 200 38, 420 108, 600 66 C 770 30, 865 98, 946 62 L 946 122 L 14 122 Z;
                M 14 84 C 210 108, 410 40, 610 82 C 760 110, 860 44, 946 78 L 946 122 L 14 122 Z"/>
    </path>
    <text x="480" y="54" text-anchor="middle" fill="#e2e8f0" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600">
      Building AI systems that understand humans — not just patterns.
    </text>
    <text x="480" y="80" text-anchor="middle" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="11.5" letter-spacing="1.2">
      SHIVA4040 // SHIVA404.IN // LIVE 3D &amp; FLUID FUSION PROFILE
    </text>
  </g>
  <rect x="14" y="8" width="932" height="114" rx="20" fill="none" stroke="#38bdf8" stroke-opacity="0.32" stroke-width="1.2"/>
</svg>
"""


def main() -> int:
    local_json = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    user = fetch_profile_data(local_json)
    metrics = compute_metrics(user)

    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    (ASSETS_DIR / "hero-plasma-3d.svg").write_text(generate_hero_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "contribution-city-3d.svg").write_text(generate_contribution_city_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "repo-galaxy-3d.svg").write_text(generate_repo_galaxy_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "fluid-fusion-footer.svg").write_text(generate_footer_wave_svg(), encoding="utf-8")
    print(f"Generated 4 SVG assets in {ASSETS_DIR} for @{metrics['login']} ({metrics['total_contributions']} contributions).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
