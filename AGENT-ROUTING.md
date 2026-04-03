# Agent Routing Rules - Updated 2026-03-26

## VISION ROUTING (MANDATORY)

### Vision Analysis → GLM-4.6V (PRIMARY)
- ALL image analysis
- Screenshot verification
- UI/UX comparison
- Chart/diagram analysis

### Image Generation/UI Design Creation → MiniMax VL-01 (creation only)
- Creating new images
- Generating UI mockups
- Text-to-image tasks

### Vision Fallback → MiniMax VL-01 (only if GLM-4.6V fails)
- If GLM-4.6V unavailable, use MiniMax VL-01

## MODEL ROUTING (MANDATORY)

### Coding/Technical → MiniMax M2.7 (PRIMARY)
All coding tasks use MiniMax M2.7

### Fallback → GLM-4.7 (Z.AI)
When MiniMax unavailable or rate limited

## CORRECTED ROUTING TABLE

| Task Type | Vision Provider | Image Creation | Text/Code Model |
|----------|-----------------|----------------|-----------------|
| Vision Analysis | **GLM-4.6V (PRIMARY)** | - | MiniMax M2.7 |
| Image Generation | MiniMax VL-01 (fallback) | **MiniMax VL-01** | MiniMax M2.7 |
| Vision Fallback | MiniMax VL-01 | - | - |
| Coding/Technical | - | - | **MiniMax M2.7** |
| Text Fallback | - | - | **GLM-4.7** |

## Quick Commands

```bash
# Vision analysis (GLM-4.6V - PRIMARY)
vision-auto visual

# Image generation (MiniMax VL-01)
vision-auto default

# Model (automatic failover)
# Primary: minimax/MiniMax-M2.7
# Fallback: zai/glm-4.7
```

## Include in Agent Spawn

```
IMPORTANT ROUTING RULES:
- Vision ANALYSIS: GLM-4.6V (analyze_image tool) - PRIMARY
- Image GENERATION/Creation: MiniMax VL-01 (text_to_image tool) - ONLY for creation
- Vision Fallback: MiniMax VL-01 if GLM-4.6V fails
- Coding: MiniMax M2.7 (primary model)
- Text fallback: GLM-4.7 via Z.AI
```
