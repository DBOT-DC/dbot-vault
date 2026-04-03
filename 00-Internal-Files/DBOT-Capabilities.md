# DBOT Capabilities with Mac Access

## What I Can Now Do

### Voice (Working)
- [x] Transcribe voice messages (whisper)
- [x] Generate voice responses (say command)
- [x] Convert audio formats (ffmpeg)

### Mac System Access
- [x] Run any terminal command
- [x] Execute scripts
- [x] Access files
- [x] Install software (brew)
- [x] Run background processes
- [x] Access git repositories

### Future Possibilities
- [ ] Run cron jobs / scheduled tasks
- [ ] Access iMessage via CLI
- [ ] Control HomeKit devices
- [ ] Access Notes app
- [ ] Run automation scripts
- [ ] Access Photos
- [ ] And much more...

## Security Considerations

### Risks
- SSH key stored in Docker container
- Container compromise = Mac access
- File system access to ~/Documents

### Mitigations
- Key can be revoked anytime
- Use specific commands only
- Minimize access footprint

## Other Bot (Penny's Existing Bot)

### Concerns
- Could have command conflicts
- Different API keys / tokens
- Separate configurations
- No overlap expected

### Separation
- Different Docker containers
- Different Telegram bot tokens
- Different GitHub tokens
