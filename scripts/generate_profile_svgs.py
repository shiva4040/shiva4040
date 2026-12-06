#!/usr/bin/env python3
"""Generate heavy-animated 3D plasma/fusion SVG assets for shiva4040's multi-page GitHub profile."""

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
      totalRepositoryContributions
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
    """Load GitHub GraphQL user data from local JSON or live GitHub API."""
    if local_json and local_json.exists():
        with local_json.open("r", encoding="utf-8-sig") as fh:
            return json.load(fh)["data"]["user"]

    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not token:
        raise RuntimeError("Missing GITHUB_TOKEN/GH_TOKEN and no local JSON snapshot provided.")

    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=json.dumps({"query": GRAPHQL_QUERY, "variables": {"login": USERNAME}}).encode("utf-8"),
        headers={
            "Authorization": f"bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "shiva4040-profile-v2",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    if "errors" in payload:
        raise RuntimeError(f"GitHub GraphQL error: {payload['errors']}")
    return payload["data"]["user"]


def compute_metrics(user: dict) -> dict:
    """Compute contributions, streaks, activity distribution, and top languages."""
    cc = user["contributionsCollection"]
    cal = cc["contributionCalendar"]
    weeks = cal["weeks"]
    days = [d for w in weeks for d in w["contributionDays"]]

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
        {"name": n, "pct": sz * 100.0 / total_bytes, "color": col}
        for n, (sz, col) in sorted(lang_totals.items(), key=lambda kv: -kv[1][0])[:6]
    ]

    commits = cc.get("totalCommitContributions", 0)
    prs = cc.get("totalPullRequestContributions", 0)
    issues = cc.get("totalIssueContributions", 0)
    private_c = cc.get("restrictedContributionsCount", 0)
    repos_created = cc.get("totalRepositoryContributions", 0)

    return {
        "name": user.get("name") or USERNAME,
        "login": user.get("login") or USERNAME,
        "followers": user["followers"]["totalCount"],
        "public_repos": user["repositories"]["totalCount"],
        "total_contributions": cal["totalContributions"],
        "active_days": active_days,
        "longest_streak": longest_streak,
        "peak_count": peak_day["contributionCount"],
        "peak_date": peak_day["date"],
        "commits": commits,
        "prs": prs,
        "issues": issues,
        "private_c": private_c,
        "repos_created": repos_created,
        "weeks": weeks,
        "top_langs": top_langs,
        "repos": user["repositories"]["nodes"],
    }


def generate_hero_fusion_svg(metrics: dict) -> str:
    """Box 1: Heavy-animated 3D plasma fusion hero with rotating hypercube & particle stream."""
    name = html.escape(metrics["name"].upper())
    login = html.escape(metrics["login"])

    # Flowing plasma particles + WinterIsComing falling snow flakes
    particles = []
    colors = ["#22d3ee", "#ec4899", "#a855f7", "#34d399", "#fbbf24"]
    for i in range(18):
        y0 = 40 + (i * 19) % 300
        dur = 4.0 + (i % 5) * 1.1
        delay = (i * 0.45) % 4.0
        col = colors[i % len(colors)]
        r = 1.6 + (i % 3) * 0.9
        particles.append(
            f'<circle cy="{y0}" r="{r:.1f}" fill="{col}" opacity="0.85">'
            f'<animate attributeName="cx" values="20;940" dur="{dur:.1f}s" begin="{delay:.2f}s" repeatCount="indefinite"/>'
            f'<animate attributeName="opacity" values="0;0.95;0.95;0" dur="{dur:.1f}s" begin="{delay:.2f}s" repeatCount="indefinite"/>'
            f'</circle>'
        )
    for i in range(28):
        sx = 30 + (i * 33) % 900
        dur = 3.8 + (i % 6) * 0.9
        delay = (i * 0.37) % 3.8
        sr = 1.2 + (i % 3) * 0.7
        particles.append(
            f'<circle cx="{sx}" r="{sr:.1f}" fill="#e0f2fe" opacity="0.82">'
            f'<animate attributeName="cy" values="14;388" dur="{dur:.1f}s" begin="{delay:.2f}s" repeatCount="indefinite"/>'
            f'<animate attributeName="cx" values="{sx};{sx + 28};{sx - 14};{sx}" dur="{dur:.1f}s" begin="{delay:.2f}s" repeatCount="indefinite"/>'
            f'</circle>'
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" width="960" height="400" role="img" aria-label="Shiva Heavy Animated 3D Fluid Plasma Hero">
  <defs>
    <linearGradient id="hBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#030510"/>
      <stop offset="45%" stop-color="#0c0a26"/>
      <stop offset="100%" stop-color="#051322"/>
    </linearGradient>
    <linearGradient id="hBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="35%" stop-color="#ec4899"/>
      <stop offset="70%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
    <linearGradient id="hTitle" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="35%" stop-color="#67e8f9"/>
      <stop offset="70%" stop-color="#f472b6"/>
      <stop offset="100%" stop-color="#fde047"/>
    </linearGradient>
    <linearGradient id="waveA" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#ec4899" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.34"/>
    </linearGradient>
    <linearGradient id="waveB" x1="100%" y1="0%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#34d399" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#6366f1" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.24"/>
    </linearGradient>
    <linearGradient id="cubeT" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#67e8f9"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <linearGradient id="cubeL" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ec4899"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>
    <linearGradient id="cubeR" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#0891b2"/>
    </linearGradient>
    <radialGradient id="blobC" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="blobM" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ec4899" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#ec4899" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="blobV" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <filter id="hBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="30"/>
    </filter>
    <filter id="hGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="4.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="hClip"><rect x="12" y="12" width="936" height="376" rx="26"/></clipPath>
    <style>
      .orbA {{ animation: drift1 8s ease-in-out infinite; }}
      .orbB {{ animation: drift2 10s ease-in-out infinite; }}
      .orbC {{ animation: drift3 9s ease-in-out infinite; }}
      .lev {{ animation: levitate 4s ease-in-out infinite; }}
      .ring1 {{ transform-origin: 752px 198px; animation: rot1 10s linear infinite; }}
      .ring2 {{ transform-origin: 752px 198px; animation: rot2 7.5s linear infinite; }}
      .ring3 {{ transform-origin: 752px 198px; animation: rot1 14s linear infinite; }}
      .scan {{ animation: scanY 4.5s linear infinite; }}
      @keyframes drift1 {{ 0%,100%{{transform:translate(0,0) scale(1)}} 50%{{transform:translate(75px,32px) scale(1.2)}} }}
      @keyframes drift2 {{ 0%,100%{{transform:translate(0,0) scale(1)}} 50%{{transform:translate(-70px,-35px) scale(1.18)}} }}
      @keyframes drift3 {{ 0%,100%{{transform:translate(0,0) scale(1)}} 50%{{transform:translate(45px,-40px) scale(1.15)}} }}
      @keyframes levitate {{ 0%,100%{{transform:translateY(0px)}} 50%{{transform:translateY(-14px)}} }}
      @keyframes rot1 {{ from{{transform:rotate(0deg)}} to{{transform:rotate(360deg)}} }}
      @keyframes rot2 {{ from{{transform:rotate(360deg)}} to{{transform:rotate(0deg)}} }}
      @keyframes scanY {{ 0%{{transform:translateY(0px);opacity:0}} 20%{{opacity:0.45}} 80%{{opacity:0.45}} 100%{{transform:translateY(370px);opacity:0}} }}
    </style>
  </defs>

  <rect width="960" height="400" rx="28" fill="#02040a"/>
  <g clip-path="url(#hClip)">
    <rect x="12" y="12" width="936" height="376" fill="url(#hBg)"/>

    <!-- Heavy Plasma Aurora Orbs -->
    <g filter="url(#hBlur)">
      <circle class="orbA" cx="160" cy="110" r="165" fill="url(#blobC)"/>
      <circle class="orbB" cx="730" cy="195" r="195" fill="url(#blobM)"/>
      <circle class="orbC" cx="440" cy="310" r="165" fill="url(#blobV)"/>
    </g>

    <!-- Dynamic Perspective Grid -->
    <g stroke="#38bdf8" stroke-opacity="0.08" stroke-width="1">
      <line x1="12" y1="88" x2="948" y2="88"/>
      <line x1="12" y1="164" x2="948" y2="164"/>
      <line x1="12" y1="240" x2="948" y2="240"/>
      <line x1="12" y1="316" x2="948" y2="316"/>
      <line x1="180" y1="12" x2="180" y2="388"/>
      <line x1="360" y1="12" x2="360" y2="388"/>
      <line x1="540" y1="12" x2="540" y2="388"/>
      <line x1="720" y1="12" x2="720" y2="388"/>
    </g>

    <!-- Scanning Plasma Beam -->
    <rect class="scan" x="12" y="12" width="936" height="3" fill="#67e8f9" filter="url(#hGlow)"/>

    <!-- Particle Stream -->
    <g>{''.join(particles)}</g>

    <!-- Heavy Fluid Morphing Waves -->
    <path fill="url(#waveA)">
      <animate attributeName="d" dur="6.5s" repeatCount="indefinite"
        values="M 12 300 C 170 230, 340 350, 520 280 C 700 215, 830 330, 948 265 L 948 388 L 12 388 Z;
                M 12 270 C 190 345, 360 220, 540 305 C 715 365, 845 235, 948 295 L 948 388 L 12 388 Z;
                M 12 300 C 170 230, 340 350, 520 280 C 700 215, 830 330, 948 265 L 948 388 L 12 388 Z"/>
    </path>
    <path fill="url(#waveB)">
      <animate attributeName="d" dur="8.5s" repeatCount="indefinite"
        values="M 12 325 C 210 370, 410 265, 610 315 C 770 355, 860 270, 948 310 L 948 388 L 12 388 Z;
                M 12 295 C 200 250, 420 355, 600 285 C 760 230, 865 340, 948 278 L 948 388 L 12 388 Z;
                M 12 325 C 210 370, 410 265, 610 315 C 770 355, 860 270, 948 310 L 948 388 L 12 388 Z"/>
    </path>

    <!-- Top Fusion Status Pill -->
    <g transform="translate(46, 40)">
      <rect width="340" height="32" rx="16" fill="#090d1f" fill-opacity="0.82" stroke="#22d3ee" stroke-opacity="0.5"/>
      <circle cx="18" cy="16" r="5" fill="#34d399" filter="url(#hGlow)">
        <animate attributeName="r" values="3.5;6.5;3.5" dur="1.6s" repeatCount="indefinite"/>
      </circle>
      <text x="34" y="20" fill="#e2e8f0" font-family="ui-monospace, SFMono-Regular, monospace" font-size="11.5" font-weight="700" letter-spacing="1.3">PLASMA FUSION ENGINE // @{login}</text>
    </g>

    <!-- Display Hero Typography (Distinct Futurist Display + Editorial Serif + Cyber Mono) -->
    <text x="46" y="144" fill="url(#hTitle)" font-family="'Arial Black', 'Trebuchet MS', sans-serif" font-size="66" font-weight="900" letter-spacing="2">{name}</text>
    <text x="48" y="178" fill="#cbd5e1" font-family="'Georgia', 'Times New Roman', serif" font-style="italic" font-size="18.5" font-weight="600" letter-spacing="0.4">
      AI/ML Researcher · Affective Computing · Creative Systems Architect
    </text>
    <text x="48" y="206" fill="#67e8f9" font-family="'Lucida Console', 'Courier New', monospace" font-size="12.5" letter-spacing="1.6">
      PERCEPTION ──► MEANING ──► ACTION  //  SHIVA404.IN
    </text>

    <!-- 4 Distinct Neon Glass Telemetry Boxes -->
    <g transform="translate(46, 236)">
      <rect x="0" y="0" width="128" height="72" rx="16" fill="#070d20" fill-opacity="0.78" stroke="#22d3ee" stroke-opacity="0.55"/>
      <text x="14" y="24" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="10" font-weight="700">CONTRIBUTIONS</text>
      <text x="14" y="54" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="25" font-weight="800">{metrics['total_contributions']}</text>

      <rect x="140" y="0" width="128" height="72" rx="16" fill="#130824" fill-opacity="0.78" stroke="#ec4899" stroke-opacity="0.55"/>
      <text x="154" y="24" fill="#f472b6" font-family="ui-monospace, monospace" font-size="10" font-weight="700">PEAK STREAK</text>
      <text x="154" y="54" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="25" font-weight="800">{metrics['longest_streak']}d</text>

      <rect x="280" y="0" width="128" height="72" rx="16" fill="#051a1b" fill-opacity="0.78" stroke="#34d399" stroke-opacity="0.55"/>
      <text x="294" y="24" fill="#6ee7b7" font-family="ui-monospace, monospace" font-size="10" font-weight="700">ACTIVE DAYS</text>
      <text x="294" y="54" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="25" font-weight="800">{metrics['active_days']}</text>

      <rect x="420" y="0" width="128" height="72" rx="16" fill="#1c1106" fill-opacity="0.78" stroke="#fbbf24" stroke-opacity="0.55"/>
      <text x="434" y="24" fill="#fde047" font-family="ui-monospace, monospace" font-size="10" font-weight="700">PUBLIC REPOS</text>
      <text x="434" y="54" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="25" font-weight="800">{metrics['public_repos']}</text>
    </g>

    <!-- Heavy 3D Rotating Gyroscope + Hypercube -->
    <g>
      <g class="ring1">
        <ellipse cx="752" cy="198" rx="134" ry="50" fill="none" stroke="#22d3ee" stroke-opacity="0.6" stroke-width="1.6" stroke-dasharray="10 6" transform="rotate(-22 752 198)"/>
        <circle cx="886" cy="198" r="5.5" fill="#67e8f9" filter="url(#hGlow)" transform="rotate(-22 752 198)"/>
      </g>
      <g class="ring2">
        <ellipse cx="752" cy="198" rx="122" ry="44" fill="none" stroke="#ec4899" stroke-opacity="0.65" stroke-width="1.6" stroke-dasharray="6 6" transform="rotate(30 752 198)"/>
        <circle cx="630" cy="198" r="5" fill="#f472b6" filter="url(#hGlow)" transform="rotate(30 752 198)"/>
      </g>
      <g class="ring3">
        <circle cx="752" cy="198" r="102" fill="none" stroke="#fbbf24" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="3 9"/>
        <circle cx="752" cy="96" r="4.5" fill="#fde047" filter="url(#hGlow)"/>
      </g>

      <g class="lev">
        <ellipse cx="752" cy="304" rx="60" ry="15" fill="#ec4899" fill-opacity="0.22" filter="url(#hGlow)"/>
        <!-- Outer Isometric Wireframe -->
        <g stroke="#67e8f9" stroke-opacity="0.62" stroke-width="1.4" fill="none">
          <polygon points="752,96 836,144 752,192 668,144"/>
          <polygon points="752,284 836,236 836,144 752,192"/>
          <polygon points="752,284 668,236 668,144 752,192"/>
        </g>
        <!-- Solid 3D Inner Cube -->
        <g filter="url(#hGlow)">
          <polygon points="752,126 808,158 752,190 696,158" fill="url(#cubeT)" stroke="#ffffff" stroke-opacity="0.8"/>
          <polygon points="696,158 752,190 752,254 696,222" fill="url(#cubeL)" stroke="#fbcfe8" stroke-opacity="0.6"/>
          <polygon points="808,158 752,190 752,254 808,222" fill="url(#cubeR)" stroke="#a7f3d0" stroke-opacity="0.6"/>
        </g>
        <circle cx="752" cy="190" r="6" fill="#ffffff" filter="url(#hGlow)">
          <animate attributeName="r" values="4;8;4" dur="1.8s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  </g>
  <rect x="12" y="12" width="936" height="376" rx="26" fill="none" stroke="url(#hBorder)" stroke-width="2"/>
</svg>
"""


def generate_identity_box_svg(metrics: dict) -> str:
    """Box 2: Cyber-Emerald Identity Box with unique AI visor vector character."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 280" width="960" height="280" role="img" aria-label="Identity and Persona Box">
  <defs>
    <linearGradient id="idBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#021412"/>
      <stop offset="55%" stop-color="#042220"/>
      <stop offset="100%" stop-color="#06141e"/>
    </linearGradient>
    <linearGradient id="idBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="50%" stop-color="#22d3ee"/>
      <stop offset="100%" stop-color="#a3e635"/>
    </linearGradient>
    <filter id="idGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="idClip"><rect x="12" y="10" width="936" height="260" rx="22"/></clipPath>
    <style>
      .visorPulse {{ animation: vPulse 2.2s ease-in-out infinite; }}
      .haloSpin {{ transform-origin: 148px 140px; animation: hSpin 16s linear infinite; }}
      .eq1 {{ animation: eqA 1.1s ease-in-out infinite; }}
      .eq2 {{ animation: eqB 1.4s ease-in-out infinite; }}
      .eq3 {{ animation: eqC 0.9s ease-in-out infinite; }}
      @keyframes vPulse {{ 0%,100%{{opacity:0.85}} 50%{{opacity:1;filter:brightness(1.3)}} }}
      @keyframes hSpin {{ from{{transform:rotate(0deg)}} to{{transform:rotate(360deg)}} }}
      @keyframes eqA {{ 0%,100%{{transform:scaleY(0.5)}} 50%{{transform:scaleY(1.25)}} }}
      @keyframes eqB {{ 0%,100%{{transform:scaleY(1.2)}} 50%{{transform:scaleY(0.45)}} }}
      @keyframes eqC {{ 0%,100%{{transform:scaleY(0.7)}} 50%{{transform:scaleY(1.35)}} }}
    </style>
  </defs>

  <rect width="960" height="280" rx="24" fill="#020608"/>
  <g clip-path="url(#idClip)">
    <rect x="12" y="10" width="936" height="260" fill="url(#idBg)"/>

    <!-- Fluid Wave Accent -->
    <path fill="#10b981" fill-opacity="0.14">
      <animate attributeName="d" dur="7s" repeatCount="indefinite"
        values="M 12 200 C 240 160, 480 245, 720 190 C 840 165, 900 215, 948 190 L 948 270 L 12 270 Z;
                M 12 185 C 240 235, 480 165, 720 220 C 840 245, 900 175, 948 205 L 948 270 L 12 270 Z;
                M 12 200 C 240 160, 480 245, 720 190 C 840 165, 900 215, 948 190 L 948 270 L 12 270 Z"/>
    </path>

    <!-- Unique Cyber-Researcher Vector Character Emblem -->
    <g>
      <circle cx="148" cy="140" r="88" fill="#064e3b" fill-opacity="0.25" stroke="#10b981" stroke-opacity="0.4" stroke-width="1.5"/>
      <g class="haloSpin">
        <circle cx="148" cy="140" r="98" fill="none" stroke="#22d3ee" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="14 8 4 8"/>
        <circle cx="246" cy="140" r="4" fill="#a3e635" filter="url(#idGlow)"/>
        <circle cx="50" cy="140" r="4" fill="#22d3ee" filter="url(#idGlow)"/>
      </g>
      <!-- Stylized Character Silhouette + Neural Visor -->
      <path d="M 102 212 C 106 180, 124 168, 148 168 C 172 168, 190 180, 194 212 Z" fill="#0f2f2b" stroke="#34d399" stroke-width="1.5"/>
      <circle cx="148" cy="126" r="34" fill="#0b2220" stroke="#34d399" stroke-width="2"/>
      <!-- Glowing Neural Crown Antennae -->
      <path d="M 130 96 L 122 76 M 148 92 L 148 70 M 166 96 L 174 76" stroke="#22d3ee" stroke-width="1.6"/>
      <circle cx="122" cy="76" r="3.5" fill="#a3e635" filter="url(#idGlow)"/>
      <circle cx="148" cy="70" r="4" fill="#22d3ee" filter="url(#idGlow)"/>
      <circle cx="174" cy="76" r="3.5" fill="#a3e635" filter="url(#idGlow)"/>
      <!-- Glowing Cyber Visor -->
      <rect class="visorPulse" x="122" y="116" width="52" height="16" rx="8" fill="#10b981" fill-opacity="0.88" stroke="#ecfccb" stroke-width="1.2" filter="url(#idGlow)"/>
      <!-- Animated Audio/Affect Wave inside Visor -->
      <g transform="translate(132, 124)" fill="#022c22">
        <rect class="eq1" x="0" y="-4" width="3" height="8" rx="1"/>
        <rect class="eq2" x="7" y="-5" width="3" height="10" rx="1"/>
        <rect class="eq3" x="14" y="-4" width="3" height="8" rx="1"/>
        <rect class="eq2" x="21" y="-5" width="3" height="10" rx="1"/>
        <rect class="eq1" x="28" y="-4" width="3" height="8" rx="1"/>
      </g>
    </g>

    <!-- Stylized Bio Boxes on Right (Editorial Serif + Technical Sans + Mono) -->
    <g transform="translate(278, 36)">
      <text x="0" y="14" fill="#34d399" font-family="'Courier New', monospace" font-size="11.5" font-weight="700" letter-spacing="2">IDENTITY NODE // PERSONA &amp; RESEARCH THESIS</text>
      <text x="0" y="48" fill="#ecfdf5" font-family="'Palatino Linotype', 'Book Antiqua', Georgia, serif" font-size="29" font-weight="700" letter-spacing="0.3">Independent AI Researcher &amp; Builder</text>
      <text x="0" y="74" fill="#99f6e4" font-family="'Trebuchet MS', 'Segoe UI', sans-serif" font-size="14.5" letter-spacing="0.2">Bridging facial affect perception, explainable ML, and low-latency edge deployment.</text>

      <!-- 3 Mini Stylized Role Boxes -->
      <g transform="translate(0, 98)">
        <rect x="0" y="0" width="202" height="100" rx="14" fill="#062825" fill-opacity="0.85" stroke="#10b981" stroke-opacity="0.5"/>
        <text x="16" y="26" fill="#a3e635" font-family="ui-monospace, monospace" font-size="11" font-weight="700">FOCUS // 01</text>
        <text x="16" y="50" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="15.5" font-weight="700">Affective Computing</text>
        <text x="16" y="72" fill="#94a3b8" font-family="'Segoe UI', sans-serif" font-size="12">Emotion → personalized action</text>

        <rect x="216" y="0" width="202" height="100" rx="14" fill="#06202e" fill-opacity="0.85" stroke="#22d3ee" stroke-opacity="0.5"/>
        <text x="232" y="26" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="11" font-weight="700">FOCUS // 02</text>
        <text x="232" y="50" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="15.5" font-weight="700">On-Device TinyML</text>
        <text x="232" y="72" fill="#94a3b8" font-family="'Segoe UI', sans-serif" font-size="12">Fast ONNX / native desktop</text>

        <rect x="432" y="0" width="202" height="100" rx="14" fill="#102512" fill-opacity="0.85" stroke="#a3e635" stroke-opacity="0.5"/>
        <text x="448" y="26" fill="#bef264" font-family="ui-monospace, monospace" font-size="11" font-weight="700">STATUS // LIVE</text>
        <text x="448" y="50" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="15.5" font-weight="700">Open to Collab</text>
        <text x="448" y="72" fill="#94a3b8" font-family="'Segoe UI', sans-serif" font-size="12">shiva404.in · {metrics['followers']} followers</text>
      </g>
    </g>
  </g>
  <rect x="12" y="10" width="936" height="260" rx="22" fill="none" stroke="url(#idBorder)" stroke-width="1.8"/>
</svg>
"""


def generate_activity_3d_svg(metrics: dict) -> str:
    """Box 3: Animated Activity Overview Radar + 3D Isometric Contribution City Skyline."""
    # Compute Activity Overview polygon proportions
    c_val = max(1, metrics["commits"] + metrics["private_c"])
    p_val = max(1, metrics["prs"] * 12)
    i_val = max(1, metrics["issues"] * 12)
    r_val = max(1, metrics["repos_created"] * 10)
    max_v = max(c_val, p_val, i_val, r_val, 100)

    # Radar center (178, 210), radius 56 (clear separation below heading)
    rcx, rcy, max_r = 178.0, 210.0, 56.0
    up = max(14.0, (c_val / max_v) * max_r)
    right = max(12.0, (r_val / max_v) * max_r)
    down = max(12.0, (p_val / max_v) * max_r)
    left = max(12.0, (i_val / max_v) * max_r)

    poly_pts = f"{rcx},{rcy - up:.1f} {rcx + right:.1f},{rcy} {rcx},{rcy + down:.1f} {rcx - left:.1f},{rcy}"
    poly_pts_pulse = f"{rcx},{rcy - up * 1.08:.1f} {rcx + right * 1.08:.1f},{rcy} {rcx},{rcy + down * 1.08:.1f} {rcx - left * 1.08:.1f},{rcy}"

    # 3D Contribution City on Right Half (x: 340..930)
    weeks = metrics["weeks"][-44:]
    origin_x = 378.0
    origin_y = 216.0
    dx_week = 9.4
    dy_week = 4.2
    dx_day = 9.8
    dy_day = -4.6
    tw = 4.2
    th = 2.1

    def c_palette(cnt: int) -> tuple[str, str, str, bool]:
        if cnt == 0:
            return ("#172038", "#0d1324", "#121a2f", False)
        if cnt <= 2:
            return ("#2dd4bf", "#0d9488", "#0f766e", False)
        if cnt <= 5:
            return ("#38bdf8", "#0284c7", "#0369a1", False)
        if cnt <= 10:
            return ("#a78bfa", "#6d28d9", "#5b21b6", True)
        return ("#fb7185", "#e11d48", "#be123c", True)

    towers = []
    for w_idx, week in enumerate(weeks):
        days = week["contributionDays"]
        for d_idx in range(len(days) - 1, -1, -1):
            cnt = days[d_idx]["contributionCount"]
            cx = origin_x + w_idx * dx_week + d_idx * dx_day
            cy = origin_y + w_idx * dy_week + d_idx * dy_day
            h = 3.0 if cnt == 0 else min(94.0, 10.0 + math.sqrt(cnt) * 16.5)
            tc, lc, rc, peak = c_palette(cnt)
            ty = cy - h

            top_pts = f"{cx:.1f},{ty - th:.1f} {cx + tw:.1f},{ty:.1f} {cx:.1f},{ty + th:.1f} {cx - tw:.1f},{ty:.1f}"
            left_pts = f"{cx - tw:.1f},{ty:.1f} {cx:.1f},{ty + th:.1f} {cx:.1f},{cy + th:.1f} {cx - tw:.1f},{cy:.1f}"
            right_pts = f"{cx:.1f},{ty + th:.1f} {cx + tw:.1f},{ty:.1f} {cx + tw:.1f},{cy:.1f} {cx:.1f},{cy + th:.1f}"

            anim = ""
            if cnt > 0:
                delay = (w_idx * 0.04 + (6 - d_idx) * 0.03)
                anim = (
                    f'<animateTransform attributeName="transform" type="translate" '
                    f'values="0,0; 0,-5; 0,0" dur="{2.2 + (w_idx % 4) * 0.35:.1f}s" '
                    f'begin="{delay:.2f}s" repeatCount="indefinite"/>'
                )
            beam = ""
            if peak:
                beam = (
                    f'<line x1="{cx:.1f}" y1="{ty - th:.1f}" x2="{cx:.1f}" y2="{ty - th - 20:.1f}" stroke="{tc}" stroke-opacity="0.6" stroke-width="1.2"/>'
                    f'<circle cx="{cx:.1f}" cy="{ty - th - 20:.1f}" r="2" fill="#ffffff"/>'
                )
            towers.append(
                f'<g>{anim}'
                f'<polygon points="{left_pts}" fill="{lc}"/>'
                f'<polygon points="{right_pts}" fill="{rc}"/>'
                f'<polygon points="{top_pts}" fill="{tc}" stroke="#ffffff" stroke-opacity="0.28" stroke-width="0.4"/>'
                f'{beam}</g>'
            )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 450" width="960" height="450" role="img" aria-label="Animated Activity Overview and 3D Contribution City">
  <defs>
    <linearGradient id="actBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050817"/>
      <stop offset="50%" stop-color="#0a122e"/>
      <stop offset="100%" stop-color="#140724"/>
    </linearGradient>
    <linearGradient id="actBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2dd4bf"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#fb7185"/>
    </linearGradient>
    <filter id="actGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="actClip"><rect x="12" y="10" width="936" height="430" rx="24"/></clipPath>
    <style>
      .radarSweep {{ transform-origin: 178px 178px; animation: sweep 5s linear infinite; }}
      .drone1 {{ animation: fly1 7s linear infinite; }}
      .drone2 {{ animation: fly2 9s linear infinite; }}
      @keyframes sweep {{ from{{transform:rotate(0deg)}} to{{transform:rotate(360deg)}} }}
      @keyframes fly1 {{ 0%{{transform:translate(360px,130px);opacity:0}} 15%{{opacity:1}} 85%{{opacity:1}} 100%{{transform:translate(910px,220px);opacity:0}} }}
      @keyframes fly2 {{ 0%{{transform:translate(890px,120px);opacity:0}} 15%{{opacity:1}} 85%{{opacity:1}} 100%{{transform:translate(390px,250px);opacity:0}} }}
    </style>
  </defs>

  <rect width="960" height="450" rx="26" fill="#02040a"/>
  <g clip-path="url(#actClip)">
    <rect x="12" y="10" width="936" height="430" fill="url(#actBg)"/>

    <!-- Left Glass Box: Animated Activity Overview Radar -->
    <rect x="28" y="28" width="300" height="394" rx="18" fill="#070d20" fill-opacity="0.82" stroke="#38bdf8" stroke-opacity="0.35"/>
    <text x="48" y="58" fill="#2dd4bf" font-family="ui-monospace, monospace" font-size="11" font-weight="700" letter-spacing="1.4">ANIMATED ACTIVITY OVERVIEW</text>
    <text x="48" y="82" fill="#f8fafc" font-family="'Segoe UI', sans-serif" font-size="19" font-weight="800">Commit &amp; Impact Radar</text>

    <!-- Radar Rings & Crosshair -->
    <circle cx="{rcx}" cy="{rcy}" r="58" fill="none" stroke="#334155" stroke-width="1"/>
    <circle cx="{rcx}" cy="{rcy}" r="38" fill="none" stroke="#334155" stroke-dasharray="3 4" stroke-width="1"/>
    <circle cx="{rcx}" cy="{rcy}" r="18" fill="none" stroke="#334155" stroke-width="1"/>
    <line x1="{rcx}" y1="{rcy - 62}" x2="{rcx}" y2="{rcy + 62}" stroke="#475569" stroke-width="1.2"/>
    <line x1="{rcx - 62}" y1="{rcy}" x2="{rcx + 62}" y2="{rcy}" stroke="#475569" stroke-width="1.2"/>

    <!-- Rotating Radar Sweep Line -->
    <g class="radarSweep" style="transform-origin: {rcx}px {rcy}px;">
      <line x1="{rcx}" y1="{rcy}" x2="{rcx}" y2="{rcy - 56}" stroke="#22d3ee" stroke-width="2" filter="url(#actGlow)"/>
    </g>

    <!-- Breathing Live Activity Polygon -->
    <polygon fill="#2dd4bf" fill-opacity="0.3" stroke="#22d3ee" stroke-width="2.2" filter="url(#actGlow)">
      <animate attributeName="points" dur="2.8s" repeatCount="indefinite" values="{poly_pts};{poly_pts_pulse};{poly_pts}"/>
    </polygon>

    <!-- Axis Labels -->
    <text x="{rcx}" y="{rcy - 68}" text-anchor="middle" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="10" font-weight="700">COMMITS ({c_val})</text>
    <text x="{rcx + 68}" y="{rcy + 4}" text-anchor="start" fill="#c4b5fd" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700">REPOS ({metrics['repos_created']})</text>
    <text x="{rcx}" y="{rcy + 76}" text-anchor="middle" fill="#5eead4" font-family="ui-monospace, monospace" font-size="10" font-weight="700">PRs ({metrics['prs']})</text>
    <text x="{rcx - 68}" y="{rcy + 4}" text-anchor="end" fill="#fda4af" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700">ISSUES ({metrics['issues']})</text>

    <!-- Animated Fluid Pulse Waveform inside Activity Box -->
    <g transform="translate(46, 304)">
      <text x="0" y="0" fill="#94a3b8" font-family="ui-monospace, monospace" font-size="10">LIVE PULSE WAVEFORM // PEAK {metrics['peak_count']} ON {metrics['peak_date']}</text>
      <rect x="0" y="12" width="264" height="68" rx="12" fill="#030712" stroke="#1e293b"/>
      <path fill="none" stroke="#2dd4bf" stroke-width="2.2" filter="url(#actGlow)">
        <animate attributeName="d" dur="3.6s" repeatCount="indefinite"
          values="M 10 56 C 45 26, 75 68, 115 36 C 155 12, 185 66, 220 34 C 240 20, 250 48, 256 44;
                  M 10 44 C 45 66, 75 20, 115 54 C 155 70, 185 22, 220 52 C 240 62, 250 30, 256 38;
                  M 10 56 C 45 26, 75 68, 115 36 C 155 12, 185 66, 220 34 C 240 20, 250 48, 256 44"/>
      </path>
      <path fill="none" stroke="#f43f5e" stroke-opacity="0.7" stroke-width="1.6">
        <animate attributeName="d" dur="4.8s" repeatCount="indefinite"
          values="M 10 46 C 55 68, 95 24, 140 50 C 185 72, 215 24, 256 48;
                  M 10 54 C 55 24, 95 68, 140 36 C 185 18, 215 62, 256 36;
                  M 10 46 C 55 68, 95 24, 140 50 C 185 72, 215 24, 256 48"/>
      </path>
    </g>

    <!-- Right Panel: 3D Contribution City Skyline -->
    <text x="354" y="54" fill="#fb7185" font-family="ui-monospace, monospace" font-size="11" font-weight="700" letter-spacing="1.4">3D CONTRIBUTION CITY // LIVE ISOMETRIC SKYLINE</text>
    <text x="354" y="84" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="24" font-weight="800">{metrics['total_contributions']} contributions · {metrics['longest_streak']}-day streak</text>

    <!-- 3D Isometric Towers -->
    <g>{''.join(towers)}</g>

    <!-- Flying Skyline Drones -->
    <circle class="drone1" r="3.5" fill="#67e8f9" filter="url(#actGlow)"/>
    <circle class="drone2" r="3.5" fill="#fb7185" filter="url(#actGlow)"/>

    <!-- Bottom HUD Strip -->
    <g transform="translate(354, 372)">
      <rect x="0" y="0" width="574" height="46" rx="12" fill="#070d20" fill-opacity="0.84" stroke="#6366f1" stroke-opacity="0.4"/>
      <text x="18" y="28" fill="#5eead4" font-family="ui-monospace, monospace" font-size="12" font-weight="700">ACTIVE: {metrics['active_days']} DAYS</text>
      <text x="175" y="28" fill="#a78bfa" font-family="ui-monospace, monospace" font-size="12" font-weight="700">STREAK: {metrics['longest_streak']} DAYS</text>
      <text x="342" y="28" fill="#fda4af" font-family="ui-monospace, monospace" font-size="12" font-weight="700">PEAK: {metrics['peak_count']} COMMITS</text>
    </g>
  </g>
  <rect x="12" y="10" width="936" height="430" rx="24" fill="none" stroke="url(#actBorder)" stroke-width="1.8"/>
</svg>
"""


def generate_repo_galaxy_svg(metrics: dict) -> str:
    """Box 4: Cosmic Repo Galaxy with zero overlapping labels and traveling plasma pulses."""
    lang_bars = []
    y_offset = 0
    for lang in metrics["top_langs"][:5]:
        name = html.escape(lang["name"])
        pct = lang["pct"]
        color = html.escape(lang["color"])
        bar_w = max(12.0, pct * 2.2)
        lang_bars.append(
            f'<g transform="translate(0, {y_offset})">'
            f'<circle cx="6" cy="10" r="5" fill="{color}"/>'
            f'<text x="18" y="14" fill="#f8fafc" font-family="\'Segoe UI\', sans-serif" font-size="13.5" font-weight="700">{name}</text>'
            f'<text x="276" y="14" text-anchor="end" fill="#cbd5e1" font-family="ui-monospace, monospace" font-size="12">{pct:.1f}%</text>'
            f'<rect x="18" y="22" width="258" height="7" rx="3.5" fill="#1e293b"/>'
            f'<rect x="18" y="22" width="{bar_w:.1f}" height="7" rx="3.5" fill="{color}">'
            f'<animate attributeName="width" values="{bar_w * 0.86:.1f};{bar_w:.1f};{bar_w * 0.86:.1f}" dur="3.5s" repeatCount="indefinite"/>'
            f'</rect>'
            f'</g>'
        )
        y_offset += 46

    # Guaranteed wide-spaced coordinates around center (668, 224)
    nodes = [
        ("FinAIOS", "#f1e05a", 668 + 105, 224 + 18, 8.5, "start", 12),
        ("previewmacos", "#38bdf8", 668 + 115, 224 + 92, 9.0, "start", 12),
        ("AXION", "#2dd4bf", 668 - 72, 224 + 95, 8.0, "end", -12),
        ("Task-scheduling", "#a855f7", 668 - 142, 224 + 12, 8.5, "end", -12),
        ("Facelock", "#34d399", 668 - 88, 224 - 84, 7.8, "end", -12),
        ("MoodifyAI", "#f472b6", 668 + 26, 224 - 118, 8.4, "start", 12),
        ("MNIST-NumPy", "#fbbf24", 668 + 148, 224 - 58, 7.8, "start", 12),
    ]
    cx, cy = 668, 224
    nodes_svg = []
    for idx, (rname, col, nx, ny, sz, anchor, tx_off) in enumerate(nodes):
        dur = 2.4 + idx * 0.4
        nodes_svg.append(
            f'<g>'
            f'<line x1="{cx}" y1="{cy}" x2="{nx}" y2="{ny}" stroke="{col}" stroke-opacity="0.35" stroke-width="1.3" stroke-dasharray="4 4"/>'
            f'<circle r="3" fill="#ffffff">'
            f'<animateMotion dur="{dur:.1f}s" repeatCount="indefinite" path="M {cx} {cy} L {nx} {ny}"/>'
            f'</circle>'
            f'<circle cx="{nx}" cy="{ny}" r="{sz + 8:.1f}" fill="{col}" fill-opacity="0.2">'
            f'<animate attributeName="r" values="{sz + 5:.1f};{sz + 13:.1f};{sz + 5:.1f}" dur="{dur:.1f}s" repeatCount="indefinite"/>'
            f'</circle>'
            f'<circle cx="{nx}" cy="{ny}" r="{sz:.1f}" fill="{col}" stroke="#ffffff" stroke-width="1.2"/>'
            f'<text x="{nx + tx_off}" y="{ny + 4}" text-anchor="{anchor}" fill="#f8fafc" font-family="ui-monospace, monospace" font-size="12" font-weight="700">{html.escape(rname)}</text>'
            f'</g>'
        )

    stars = []
    for i in range(52):
        sx = 370 + ((i * 131) % 560)
        sy = 28 + ((i * 97) % 368)
        sr = 0.8 + (i % 3) * 0.55
        stars.append(
            f'<circle cx="{sx}" cy="{sy}" r="{sr:.1f}" fill="#e2e8f0">'
            f'<animate attributeName="opacity" values="0.1;0.9;0.1" dur="{1.8 + (i % 5) * 0.6:.1f}s" repeatCount="indefinite"/>'
            f'</circle>'
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 430" width="960" height="430" role="img" aria-label="Cosmic Repo Galaxy and Language Fusion">
  <defs>
    <linearGradient id="gBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#060516"/>
      <stop offset="50%" stop-color="#0e0b2e"/>
      <stop offset="100%" stop-color="#071226"/>
    </linearGradient>
    <linearGradient id="gBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="50%" stop-color="#a855f7"/>
      <stop offset="100%" stop-color="#22d3ee"/>
    </linearGradient>
    <radialGradient id="gCore" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#a855f7" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="gClip"><rect x="12" y="10" width="936" height="410" rx="24"/></clipPath>
    <style>
      .oRing1 {{ transform-origin: 668px 224px; animation: oRotA 18s linear infinite; }}
      .oRing2 {{ transform-origin: 668px 224px; animation: oRotB 24s linear infinite; }}
      @keyframes oRotA {{ from{{transform:rotate(0deg)}} to{{transform:rotate(360deg)}} }}
      @keyframes oRotB {{ from{{transform:rotate(360deg)}} to{{transform:rotate(0deg)}} }}
    </style>
  </defs>

  <rect width="960" height="430" rx="26" fill="#02030a"/>
  <g clip-path="url(#gClip)">
    <rect x="12" y="10" width="936" height="410" fill="url(#gBg)"/>
    {''.join(stars)}
    <circle cx="{cx}" cy="{cy}" r="190" fill="url(#gCore)"/>

    <g class="oRing1">
      <ellipse cx="{cx}" cy="{cy}" rx="185" ry="112" fill="none" stroke="#a855f7" stroke-opacity="0.34" stroke-width="1.4" stroke-dasharray="8 6"/>
    </g>
    <g class="oRing2">
      <ellipse cx="{cx}" cy="{cy}" rx="124" ry="72" fill="none" stroke="#fbbf24" stroke-opacity="0.34" stroke-width="1.4" stroke-dasharray="5 5"/>
    </g>

    <!-- Core Star -->
    <circle cx="{cx}" cy="{cy}" r="22" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
    <circle cx="{cx}" cy="{cy}" r="11" fill="#fde047">
      <animate attributeName="r" values="8;13;8" dur="2s" repeatCount="indefinite"/>
    </circle>
    <text x="{cx}" y="{cy + 36}" text-anchor="middle" fill="#fde047" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700">@shiva4040</text>

    {''.join(nodes_svg)}

    <!-- Left Glass Box -->
    <rect x="34" y="34" width="320" height="362" rx="18" fill="#090b1d" fill-opacity="0.86" stroke="#a855f7" stroke-opacity="0.4"/>
    <text x="54" y="66" fill="#fbbf24" font-family="ui-monospace, monospace" font-size="11" font-weight="700" letter-spacing="1.4">COSMIC REPO GALAXY // FUSION</text>
    <text x="54" y="96" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="23" font-weight="800">{metrics['public_repos']} Public Systems</text>
    <g transform="translate(54, 126)">
      {''.join(lang_bars)}
    </g>
  </g>
  <rect x="12" y="10" width="936" height="410" rx="24" fill="none" stroke="url(#gBorder)" stroke-width="1.8"/>
</svg>
"""


def generate_research_box_svg() -> str:
    """Box 5: Neural Lab & Research Pods with animated synaptic pulse lines."""
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 320" width="960" height="320" role="img" aria-label="Neural Research Pods">
  <defs>
    <linearGradient id="rBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#14061f"/>
      <stop offset="50%" stop-color="#1e0a2f"/>
      <stop offset="100%" stop-color="#0b0820"/>
    </linearGradient>
    <linearGradient id="rBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f472b6"/>
      <stop offset="50%" stop-color="#c084fc"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
    <filter id="rGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <clipPath id="rClip"><rect x="12" y="10" width="936" height="300" rx="24"/></clipPath>
  </defs>
  <rect width="960" height="320" rx="26" fill="#040208"/>
  <g clip-path="url(#rClip)">
    <rect x="12" y="10" width="936" height="300" fill="url(#rBg)"/>

    <text x="46" y="50" fill="#f472b6" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">NEURAL MATRIX LAB // RESEARCH ARCHITECTURE</text>
    <text x="46" y="80" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="25" font-weight="800">Three Core AI Research Tracks</text>

    <!-- Animated Synapse Connectors between Pods -->
    <path d="M 314 185 C 335 155, 345 215, 366 185" stroke="#f472b6" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
    <path d="M 618 185 C 638 155, 648 215, 668 185" stroke="#fbbf24" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
    <circle r="4.5" fill="#ffffff" filter="url(#rGlow)">
      <animateMotion dur="2.2s" repeatCount="indefinite" path="M 70 185 L 890 185"/>
    </circle>

    <!-- Pod 1: Cross-Modal Affect -->
    <g transform="translate(46, 108)">
      <rect width="268" height="164" rx="18" fill="#1e0b2e" fill-opacity="0.88" stroke="#f472b6" stroke-opacity="0.65" stroke-width="1.5"/>
      <circle cx="36" cy="36" r="14" fill="#be185d" fill-opacity="0.35" stroke="#f472b6"/>
      <circle cx="36" cy="36" r="5" fill="#f472b6">
        <animate attributeName="r" values="4;7;4" dur="1.8s" repeatCount="indefinite"/>
      </circle>
      <text x="60" y="40" fill="#fbcfe8" font-family="ui-monospace, monospace" font-size="11" font-weight="700">POD 01 // AFFECT</text>
      <text x="22" y="78" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="17" font-weight="800">Cross-Modal Sensing</text>
      <text x="22" y="104" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="12.5">Vision + Audio + Context</text>
      <text x="22" y="124" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="12.5">Adaptive MoodifyAI loop</text>
      <rect x="22" y="138" width="110" height="6" rx="3" fill="#f472b6"/>
    </g>

    <!-- Pod 2: Edge TinyML -->
    <g transform="translate(346, 108)">
      <rect width="268" height="164" rx="18" fill="#170f38" fill-opacity="0.88" stroke="#c084fc" stroke-opacity="0.65" stroke-width="1.5"/>
      <circle cx="36" cy="36" r="14" fill="#6d28d9" fill-opacity="0.35" stroke="#c084fc"/>
      <circle cx="36" cy="36" r="5" fill="#c084fc">
        <animate attributeName="r" values="4;7;4" dur="2.1s" repeatCount="indefinite"/>
      </circle>
      <text x="60" y="40" fill="#e9d5ff" font-family="ui-monospace, monospace" font-size="11" font-weight="700">POD 02 // EDGE ML</text>
      <text x="22" y="78" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="17" font-weight="800">Real-Time On-Device</text>
      <text x="22" y="104" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="12.5">Tiny footprint, low latency</text>
      <text x="22" y="124" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="12.5">ONNX · PyQt6 · Android Kotlin</text>
      <rect x="22" y="138" width="145" height="6" rx="3" fill="#c084fc"/>
    </g>

    <!-- Pod 3: Neuro-Symbolic -->
    <g transform="translate(646, 108)">
      <rect width="268" height="164" rx="18" fill="#231608" fill-opacity="0.88" stroke="#fbbf24" stroke-opacity="0.65" stroke-width="1.5"/>
      <circle cx="36" cy="36" r="14" fill="#b45309" fill-opacity="0.35" stroke="#fbbf24"/>
      <circle cx="36" cy="36" r="5" fill="#fbbf24">
        <animate attributeName="r" values="4;7;4" dur="1.6s" repeatCount="indefinite"/>
      </circle>
      <text x="60" y="40" fill="#fef08a" font-family="ui-monospace, monospace" font-size="11" font-weight="700">POD 03 // REASONING</text>
      <text x="22" y="78" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="17" font-weight="800">Symbolic-Neural AI</text>
      <text x="22" y="104" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="12.5">Explainable guidance graphs</text>
      <text x="22" y="124" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="12.5">First-principles NumPy math</text>
      <rect x="22" y="138" width="128" height="6" rx="3" fill="#fbbf24"/>
    </g>
  </g>
  <rect x="12" y="10" width="936" height="300" rx="24" fill="none" stroke="url(#rBorder)" stroke-width="1.8"/>
</svg>
"""


def generate_slides_portal_svg() -> str:
    """Box 6: Interactive Presentation Slides Deck Portal Banner."""
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 280" width="960" height="280" role="img" aria-label="Presentation Slides Portal">
  <defs>
    <linearGradient id="sBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#190b06"/>
      <stop offset="50%" stop-color="#1d0d1d"/>
      <stop offset="100%" stop-color="#090e22"/>
    </linearGradient>
    <linearGradient id="sBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#fb7185"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <clipPath id="sClip"><rect x="12" y="10" width="936" height="260" rx="22"/></clipPath>
    <style>
      .cardFloat1 {{ animation: cf1 4.2s ease-in-out infinite; }}
      .cardFloat2 {{ animation: cf2 4.8s ease-in-out infinite; }}
      .cardFloat3 {{ animation: cf3 3.9s ease-in-out infinite; }}
      @keyframes cf1 {{ 0%,100%{{transform:translateY(0px)}} 50%{{transform:translateY(-8px)}} }}
      @keyframes cf2 {{ 0%,100%{{transform:translateY(0px)}} 50%{{transform:translateY(-11px)}} }}
      @keyframes cf3 {{ 0%,100%{{transform:translateY(0px)}} 50%{{transform:translateY(-6px)}} }}
    </style>
  </defs>
  <rect width="960" height="280" rx="24" fill="#030205"/>
  <g clip-path="url(#sClip)">
    <rect x="12" y="10" width="936" height="260" fill="url(#sBg)"/>

    <text x="48" y="56" fill="#fbbf24" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">MULTI-PAGE DECK // INTERACTIVE SLIDES</text>
    <text x="48" y="96" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="30" font-weight="900">Architecture &amp; Research Slides</text>
    <text x="48" y="128" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="14.5">6 visual slides covering AI vision, live systems, benchmarks, and roadmap.</text>

    <g transform="translate(48, 164)">
      <rect width="236" height="44" rx="12" fill="#f59e0b"/>
      <text x="118" y="27" text-anchor="middle" fill="#090d16" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800">OPEN SLIDES DECK →</text>
    </g>

    <!-- 3D Floating Fanned Slide Cards -->
    <g class="cardFloat1" transform="translate(530, 54) rotate(-6)">
      <rect width="160" height="175" rx="16" fill="#1e1b4b" stroke="#818cf8" stroke-width="1.5"/>
      <text x="18" y="34" fill="#818cf8" font-family="ui-monospace, monospace" font-size="11" font-weight="700">SLIDE 01</text>
      <text x="18" y="64" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800">Vision &amp; Core</text>
      <rect x="18" y="86" width="124" height="58" rx="8" fill="#312e81"/>
    </g>
    <g class="cardFloat2" transform="translate(645, 42) rotate(0)">
      <rect width="165" height="184" rx="16" fill="#31102f" stroke="#fb7185" stroke-width="1.8"/>
      <text x="18" y="34" fill="#fda4af" font-family="ui-monospace, monospace" font-size="11" font-weight="700">SLIDE 02–04</text>
      <text x="18" y="64" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800">AI Systems</text>
      <rect x="18" y="86" width="128" height="62" rx="8" fill="#4c0519"/>
      <circle cx="82" cy="117" r="16" fill="#fb7185"/>
    </g>
    <g class="cardFloat3" transform="translate(762, 58) rotate(6)">
      <rect width="160" height="175" rx="16" fill="#06282e" stroke="#22d3ee" stroke-width="1.5"/>
      <text x="18" y="34" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="11" font-weight="700">SLIDE 05–06</text>
      <text x="18" y="64" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="800">3D &amp; Roadmap</text>
      <rect x="18" y="86" width="124" height="58" rx="8" fill="#083344"/>
    </g>
  </g>
  <rect x="12" y="10" width="936" height="260" rx="22" fill="none" stroke="url(#sBorder)" stroke-width="1.8"/>
</svg>
"""


def generate_footer_ocean_svg() -> str:
    """Box 7: Heavy fluid plasma ocean wave footer."""
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 150" width="960" height="150" role="img" aria-label="Fluid Fusion Ocean Footer">
  <defs>
    <linearGradient id="fo1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.45"/>
      <stop offset="50%" stop-color="#ec4899" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="fo2" x1="100%" y1="0%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#34d399" stop-opacity="0.34"/>
      <stop offset="50%" stop-color="#fbbf24" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.38"/>
    </linearGradient>
    <clipPath id="foClip"><rect x="12" y="8" width="936" height="134" rx="22"/></clipPath>
  </defs>
  <rect width="960" height="150" rx="24" fill="#02040a"/>
  <g clip-path="url(#foClip)">
    <rect x="12" y="8" width="936" height="134" fill="#050816"/>
    <path fill="url(#fo1)">
      <animate attributeName="d" dur="6s" repeatCount="indefinite"
        values="M 12 78 C 170 32, 340 120, 520 68 C 700 22, 825 110, 948 56 L 948 142 L 12 142 Z;
                M 12 58 C 185 115, 360 28, 530 82 C 710 125, 835 34, 948 76 L 948 142 L 12 142 Z;
                M 12 78 C 170 32, 340 120, 520 68 C 700 22, 825 110, 948 56 L 948 142 L 12 142 Z"/>
    </path>
    <path fill="url(#fo2)">
      <animate attributeName="d" dur="8.5s" repeatCount="indefinite"
        values="M 12 94 C 210 124, 410 40, 610 92 C 760 124, 860 44, 948 86 L 948 142 L 12 142 Z;
                M 12 72 C 200 36, 420 122, 600 72 C 770 30, 865 114, 948 64 L 948 142 L 12 142 Z;
                M 12 94 C 210 124, 410 40, 610 92 C 760 124, 860 44, 948 86 L 948 142 L 12 142 Z"/>
    </path>
    <text x="480" y="54" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="15.5" font-weight="800">
      Building AI systems that understand humans — not just patterns.
    </text>
    <text x="480" y="82" text-anchor="middle" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.4">
      SHIVA4040 // SHIVA404.IN // HEAVY 3D FLUID FUSION UI/UX
    </text>
  </g>
  <rect x="12" y="8" width="936" height="134" rx="22" fill="none" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1.5"/>
</svg>
"""


def generate_popular_repos_box_svg() -> str:
    """Box 4b: Animated 3-Slide Carousel Box showcasing 9 Pinned & Popular Repositories."""
    slides = [
        (
            "SLIDE 01 / 03 · SECURITY, AFFECTIVE AI & GUIDANCE",
            [
                ("password_manager_system", "Security & UX (★1)", "Local encryption vault with memorability UX", "#fb7185", "#1f0814", "✦"),
                ("MoodifyAI", "Affective Computing", "Facial emotion to personalized music loop", "#38bdf8", "#071426", "✧"),
                ("AI-Career-Guidance", "Hybrid Reasoning", "Explainable skill-aware career path logic", "#fbbf24", "#211404", "❖"),
            ],
        ),
        (
            "SLIDE 02 / 03 · FINTECH, NATIVE DESKTOP & AUTOMATION",
            [
                ("FinAIOS", "FinTech AI", "React · Vite · Tailwind · Recharts suite", "#06b6d4", "#041424", "◈"),
                ("previewmacos", "Native Desktop", "Python · PyQt6 · PyMuPDF PDF & image tool", "#ec4899", "#1a0624", "✦"),
                ("AXION", "AI Automation", "Modular intelligent workflows in Python", "#10b981", "#031b16", "⬡"),
            ],
        ),
        (
            "SLIDE 03 / 03 · ANDROID EDGE, VISION & PURE MATH",
            [
                ("Task-scheduling", "Android Touchless", "Kotlin automation built for Galaxy Tab A9", "#a855f7", "#100826", "⚡"),
                ("Facelock", "Computer Vision", "Real-time OpenCV biometric recognition", "#f59e0b", "#210e04", "❖"),
                ("MNIST-From-Scratch", "First-Principles DL", "Pure Math & NumPy (zero PyTorch)", "#34d399", "#041b16", "◈"),
            ],
        ),
    ]

    slide_groups = []
    for s_idx, (s_label, cards) in enumerate(slides):
        cls = f"repoSlide{s_idx + 1}"
        cards_markup = []
        for c_idx, (title, domain, desc, col, bg, glyph) in enumerate(cards):
            x = 34 + c_idx * 302
            y = 112
            if len(desc) <= 34:
                line1, line2 = desc, ""
            else:
                line1 = desc[:34].rsplit(" ", 1)[0]
                line2 = desc[len(line1):].strip()
            cards_markup.append(
                f'<g transform="translate({x}, {y})">'
                f'<rect width="286" height="206" rx="18" fill="{bg}" fill-opacity="0.94" stroke="{col}" stroke-opacity="0.65" stroke-width="1.6"/>'
                f'<circle cx="28" cy="30" r="13" fill="{col}" fill-opacity="0.2" stroke="{col}" stroke-opacity="0.7"/>'
                f'<text x="28" y="35" text-anchor="middle" fill="{col}" font-family="sans-serif" font-size="14" font-weight="800">{glyph}</text>'
                f'<text x="50" y="34" fill="{col}" font-family="\'Lucida Console\', monospace" font-size="10.5" font-weight="700">{html.escape(domain.upper())}</text>'
                f'<text x="20" y="76" fill="#ffffff" font-family="\'Arial Black\', \'Trebuchet MS\', sans-serif" font-size="16.5" font-weight="900">{html.escape(title)}</text>'
                f'<text x="20" y="106" fill="#cbd5e1" font-family="\'Georgia\', serif" font-style="italic" font-size="12.5">{html.escape(line1)}</text>'
                f'<text x="20" y="126" fill="#94a3b8" font-family="\'Georgia\', serif" font-style="italic" font-size="12">{html.escape(line2)}</text>'
                f'<rect x="20" y="156" width="132" height="28" rx="14" fill="{col}" fill-opacity="0.18" stroke="{col}" stroke-opacity="0.5"/>'
                f'<text x="86" y="174" text-anchor="middle" fill="{col}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700">OPEN REPO PAGE →</text>'
                f'<rect x="20" y="194" width="246" height="3" rx="1.5" fill="{col}" fill-opacity="0.6"/>'
                f'</g>'
            )
        slide_groups.append(
            f'<g class="{cls}">'
            f'<text x="36" y="92" fill="#e2e8f0" font-family="\'Lucida Console\', monospace" font-size="11.5" font-weight="700" letter-spacing="1.4">{html.escape(s_label)}</text>'
            f'{"".join(cards_markup)}'
            f'</g>'
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 390" width="960" height="390" role="img" aria-label="Pinned and Popular Repositories Animated Slide Box">
  <defs>
    <linearGradient id="popBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050816"/>
      <stop offset="50%" stop-color="#110926"/>
      <stop offset="100%" stop-color="#051320"/>
    </linearGradient>
    <linearGradient id="popBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#ec4899"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
    <clipPath id="popClip"><rect x="12" y="10" width="936" height="370" rx="24"/></clipPath>
    <style>
      .repoSlide1 {{ animation: rSlide1 15s ease-in-out infinite; }}
      .repoSlide2 {{ animation: rSlide2 15s ease-in-out infinite; }}
      .repoSlide3 {{ animation: rSlide3 15s ease-in-out infinite; }}
      .slideBar {{ animation: sBar 15s linear infinite; }}
      @keyframes rSlide1 {{
        0%, 29% {{ opacity: 1; transform: translateX(0px); }}
        33%, 96% {{ opacity: 0; transform: translateX(-28px); }}
        100% {{ opacity: 1; transform: translateX(0px); }}
      }}
      @keyframes rSlide2 {{
        0%, 30% {{ opacity: 0; transform: translateX(28px); }}
        34%, 62% {{ opacity: 1; transform: translateX(0px); }}
        66%, 100% {{ opacity: 0; transform: translateX(-28px); }}
      }}
      @keyframes rSlide3 {{
        0%, 63% {{ opacity: 0; transform: translateX(28px); }}
        67%, 96% {{ opacity: 1; transform: translateX(0px); }}
        100% {{ opacity: 0; transform: translateX(-28px); }}
      }}
      @keyframes sBar {{
        0% {{ width: 40px; }}
        33% {{ width: 290px; }}
        66% {{ width: 580px; }}
        100% {{ width: 888px; }}
      }}
    </style>
  </defs>
  <rect width="960" height="390" rx="26" fill="#02030a"/>
  <g clip-path="url(#popClip)">
    <rect x="12" y="10" width="936" height="370" fill="url(#popBg)"/>
    <path fill="#ec4899" fill-opacity="0.14">
      <animate attributeName="d" dur="7.5s" repeatCount="indefinite"
        values="M 12 330 C 240 285, 480 370, 720 315 C 840 290, 900 340, 948 310 L 948 380 L 12 380 Z;
                M 12 310 C 240 360, 480 285, 720 345 C 840 365, 900 295, 948 330 L 948 380 L 12 380 Z;
                M 12 330 C 240 285, 480 370, 720 315 C 840 290, 900 340, 948 310 L 948 380 L 12 380 Z"/>
    </path>
    <text x="36" y="44" fill="#fbbf24" font-family="'Lucida Console', monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">PINNED &amp; POPULAR REPOSITORIES // AUTO-SLIDING DECK</text>
    <text x="36" y="70" fill="#ffffff" font-family="'Arial Black', 'Trebuchet MS', sans-serif" font-size="22" font-weight="900">Flagship Systems — Boxes &amp; Slides</text>

    <!-- Slide Indicators -->
    <g transform="translate(744, 34)">
      <rect x="0" y="0" width="54" height="24" rx="12" fill="#fb7185" fill-opacity="0.24" stroke="#fb7185"/>
      <text x="27" y="16" text-anchor="middle" fill="#fda4af" font-family="ui-monospace, monospace" font-size="10" font-weight="700">01</text>
      <rect x="62" y="0" width="54" height="24" rx="12" fill="#06b6d4" fill-opacity="0.24" stroke="#06b6d4"/>
      <text x="89" y="16" text-anchor="middle" fill="#67e8f9" font-family="ui-monospace, monospace" font-size="10" font-weight="700">02</text>
      <rect x="124" y="0" width="54" height="24" rx="12" fill="#a855f7" fill-opacity="0.24" stroke="#a855f7"/>
      <text x="151" y="16" text-anchor="middle" fill="#d8b4fe" font-family="ui-monospace, monospace" font-size="10" font-weight="700">03</text>
    </g>

    {''.join(slide_groups)}

    <!-- Animated Progress Bar at Bottom -->
    <rect x="36" y="346" width="888" height="5" rx="2.5" fill="#1e293b"/>
    <rect class="slideBar" x="36" y="346" width="888" height="5" rx="2.5" fill="url(#popBorder)"/>
  </g>
  <rect x="12" y="10" width="936" height="370" rx="24" fill="none" stroke="url(#popBorder)" stroke-width="1.8"/>
</svg>
"""


def main() -> int:
    local_json = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    user = fetch_profile_data(local_json)
    metrics = compute_metrics(user)

    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    (ASSETS_DIR / "v2-hero-fusion.svg").write_text(generate_hero_fusion_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "v2-identity-box.svg").write_text(generate_identity_box_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "v2-activity-3d.svg").write_text(generate_activity_3d_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "v2-repo-galaxy.svg").write_text(generate_repo_galaxy_svg(metrics), encoding="utf-8")
    (ASSETS_DIR / "v2-popular-repos-box.svg").write_text(generate_popular_repos_box_svg(), encoding="utf-8")
    (ASSETS_DIR / "v2-research-box.svg").write_text(generate_research_box_svg(), encoding="utf-8")
    (ASSETS_DIR / "v2-slides-portal.svg").write_text(generate_slides_portal_svg(), encoding="utf-8")
    (ASSETS_DIR / "v2-footer-ocean.svg").write_text(generate_footer_ocean_svg(), encoding="utf-8")
    print(f"Generated 7 v2 heavy-animated SVGs in {ASSETS_DIR} for @{metrics['login']}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
