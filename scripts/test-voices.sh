#!/bin/bash
# Test Edge TTS Voices using macOS say command

TEXT="Hey Penny, this is DBOT testing voices. To the moon together!"

echo "=== Voice Samples ==="
echo ""
echo "1. Michelle (current): say -v Michelle"
echo "2. Guy: say -v Guy"  
echo "3. Samantha: say -v Samantha"
echo "4. Alex: say -v Alex"
echo "5. Victoria: say -v Victoria"
echo ""
echo "Try each one with: say -v VOICE_NAME 'your text'"
echo ""

# List available voices
echo "Available voices:"
say -v "?"
