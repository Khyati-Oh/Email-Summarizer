# Gmail Email Summarizer 📧✨

AI-powered Chrome extension that summarizes Gmail emails using Google's Gemini API.

## 🎯 Features
- One-click email summarization
- Multiple summary formats (brief, detailed, bullets)
- In-email summary display
- Secure API key storage
- Works with text, images, and GIF emails


## 🛠️ Tech Stack
- JavaScript (Vanilla)
- Chrome Extension APIs (Manifest V3)
- Google Gemini API
- HTML/CSS

## 📦 Installation

### For Users:
1. Clone this repo: `git clone https://github.com/yourusername/gmail-summarizer.git`
2. Open Chrome and go to `chrome://extensions`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the extension folder
5. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)
6. Click the extension icon → Options → Enter your API key

### For Developers:
```bash
git clone https://github.com/yourusername/gmail-summarizer.git
cd gmail-summarizer
# No build step needed - it's vanilla JS!
```

## 💡 How It Works
1. Content script detects when you open a Gmail email
2. Extracts email text using DOM selectors
3. Sends text to Gemini API for summarization
4. Displays summary in popup


## 🔒 Privacy
- API key stored locally using Chrome Storage API
- No data sent to third parties except Gemini API
- Email content never stored

## 🤝 Contributing
Pull requests welcome! Feel free to open issues.

## 📝 License
MIT License

## 👤 Author
*Khyati*

---
⭐ If you found this helpful, please star the repo!
```
