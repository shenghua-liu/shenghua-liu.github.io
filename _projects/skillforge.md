---
layout: page
title: SkillForge
description: Co-evolving skills and agents via dynamic skill lifecycles
img: assets/img/projects/skillforge.png
importance: 1
category: work
github: https://github.com/YuyaoGe/SkillForge
related_publications: true
---

SkillForge is an agentic reinforcement learning method in which the skill library and the policy co-evolve. Each skill moves through a fitness-driven lifecycle of trial, active, stable, and retired states, so obsolete or harmful skills are retired instead of accumulating in the agent's context. A pre-RL evaluation first filters the seed library, and training then continues with selective retirement, stabilization, and LLM-guided mutation. The work is accepted at NeurIPS 2026 {% cite ge2026skillforge %}. The project page is [https://geyuyao.com/skillforge/](https://geyuyao.com/skillforge/).
