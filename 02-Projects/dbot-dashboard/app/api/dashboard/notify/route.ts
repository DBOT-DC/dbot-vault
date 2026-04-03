import { NextRequest, NextResponse } from 'next/server';
import { execSync } from 'child_process';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;
    
    if (!message) {
      return NextResponse.json({ 
        success: false, 
        error: 'Message is required' 
      }, { status: 400 });
    }

    // Send notification via DBOT Telegram bot
    // This actually sends a message to Penny
    const timestamp = new Date().toLocaleTimeString();
    const notificationText = `🔔 *Dashboard Notification*\n\n📝 ${message}\n\n⏰ ${timestamp}`;
    
    // Use curl to send via Telegram Bot API
    const botToken = process.env.DBOT_DC_BOT_TOKEN || '7737010131:AAEQ4J3bvG2qwny3xmP7J8xMpQ9Y9pKpM00';
    const chatId = '5268575245'; // Penny's Telegram ID
    
    try {
      const encodedText = encodeURIComponent(notificationText);
      const url = `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodedText}&parse_mode=Markdown`;
      
      execSync(`curl -s "${url}"`, { timeout: 5000 });
      
      return NextResponse.json({ 
        success: true, 
        message: 'Notification sent to Telegram',
        notification: message,
        timestamp: new Date().toISOString()
      });
    } catch (telegramError) {
      // If Telegram fails, at least log it
      console.log('Telegram notification:', notificationText);
      
      return NextResponse.json({ 
        success: true, 
        message: 'Notification logged (Telegram unavailable)',
        notification: message,
        timestamp: new Date().toISOString()
      });
    }
  } catch (err) {
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to send notification' 
    }, { status: 500 });
  }
}
