# DBOT Visual Assets

## Reference Images
Location: `~/Documents/DBOT-Vault/05-Branding/`

### Reference Style Guide
- **Subject:** Cyberpunk robotic Shiba Inu (Dogecoin reference)
- **Colors:** Electric Purple (#8B5CF6), Cyan/Teal (#06B6D4), Gold accents
- **Style:** Hyper-realistic, futuristic, cinematic lighting
- **Key Elements:** 
  - Glowing circuit patterns
  - Ð (Dogecoin) symbol prominently displayed
  - Blockchain/tech motifs
  - Neon rim lighting

## Generated Visuals

| File | Description | Style |
|------|-------------|-------|
| dbot-visual-1.jpg | Full body standing | Dark platform, circuit patterns |
| dbot-visual-2.jpg | Action pose | Running through neon city |
| dbot-visual-3.jpg | Heroic portrait | Close-up, dramatic rim lighting |
| dbot-visual-4.jpg | Agent Squad | 3 variants (purple, white, black) |

## Usage Guidelines
- For posts: Use dbot-visual-1 or 3 for professional
- For social: Use dbot-visual-2 for dynamic content
- For community: Use dbot-visual-4 to show team concept

## Image Generation Commands
```bash
# Generate new DBOT image
curl -X POST "https://api.minimax.io/v1/image_generation" \
  -H "Authorization: Bearer $MINIMAX_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"image-01","prompt":"[description]"}'
```

## Prompts Used
1. "Hyper-realistic robotic Shiba Inu dog, full body standing, cyberpunk aesthetic..."
2. "Cyberpunk robotic Shiba Inu dog, dynamic action pose, running through neon city..."
3. "Epic heroic portrait of robotic Shiba Inu AI agent..."
4. "Group of 3 different robotic Shiba Inu dogs standing together..."
