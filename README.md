# AI Realm AI Auditor

AI Realm AI Auditor is a tool that scans and audits blockchain contracts and customer code with high accuracy. By using just a contract address, it quickly analyzes and audits smart contracts across cryptocurrency platforms. The AI-powered engine leverages a vast database of contract codes to ensure fast and reliable results. This solution enhances security and provides blockchain developers with accurate and efficient contract audits.

## Features

- **Smart Contract Auditing:** Analyze and audit smart contracts using only the contract address.
- **Wallet Analysis:** Retrieve and summarize wallet information across multiple blockchains.
- **AI-Powered Code Review:** Leverage AI to audit custom code and smart contracts for vulnerabilities and issues.
- **Comprehensive Blockchain Scanning:** Fetch project, liquidity, holder, and score data for contracts.
- **Telegram Bot Interface:** Interact with the auditor via Telegram commands for a seamless user experience.

## Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- Telegram account (to use the bot)

### Python Dependencies
Install Python dependencies using pip:

```bash
pip install -r requirements.txt
```

### Node.js Dependencies
Install Node.js dependencies using npm:

```bash
npm install
```

## Usage

### 1. Set up Environment Variables
Create a `.env` file in the project root and add your Telegram bot token:

```
TG_TOKEN=your_telegram_bot_token_here
ADMIN=your_telegram_user_id
```

### 2. Start the Telegram Bot
Run the main application:

```bash
python app.py
```

### 3. Telegram Bot Commands
Interact with the bot using the following commands:

- `/start` — Displays help text
- `/wallet <address>` — Displays information about a wallet based on the given address
- `/audit <contract_address>` — Perform AI analysis on the given contract address
- `/help` — How to use the bot
- `/stats` — Displays the bot stats

### 4. How It Works
- The bot uses both Python and Node.js scripts to fetch blockchain data, analyze smart contracts, and audit code.
- Node.js scripts handle blockchain data scraping and GraphQL queries.
- Python handles Telegram bot logic, AI-powered code auditing, and result formatting.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for improvements or bug fixes.

## License

Specify your license here (e.g., MIT, Apache 2.0, etc.)
