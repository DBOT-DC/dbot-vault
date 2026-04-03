#!/bin/bash
# Install Whisper CLI on Mac for DBOT transcription
# Run this on your Mac terminal

echo "=== Installing Whisper CLI for DBOT ==="

# Check if brew is installed
if ! command -v brew &> /dev/null; then
    echo "Installing Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

# Install whisper
echo "Installing whisper..."
brew install whisper

# Also install ffmpeg (needed for audio conversion)
echo "Installing ffmpeg..."
brew install ffmpeg

echo ""
echo "=== Installation Complete ==="
echo "Test with: whisper --help"
echo ""
echo "Then I'll be able to transcribe your voice messages!"
