# CLAUDE.md - Workspace Agent Instructions

## Vision & Model Routing (Updated 2026-03-26)

### Vision Analysis → GLM-4.6V (PRIMARY)
Use `analyze_image` tool with GLM-4.6V for ALL image analysis

### Image Generation/UI Design → MiniMax VL-01
Use `text_to_image` tool with MiniMax VL-01 for creating images

### Coding → MiniMax M2.7 (PRIMARY)
Primary model for all coding tasks

### Text Fallback → GLM-4.7 (Z.AI)

## Commands

```bash
vision-auto visual   # GLM-4.6V for analysis (should be default)
vision-auto default # MiniMax VL-01 for generation
```
