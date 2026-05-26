# tax-tag

Hey there! `tax-tag` is a simple CLI tool to help you categorize your receipts for content creation tax deductions. Just feed it a file or some text, and it'll use OpenAI to break down the line items into tax-friendly categories like Equipment, Software, or Travel!

## Usage

```bash
# Analyze a text string
node bin/index.js --text "Bought a new Sony camera for $2000 and lunch for $20"

# Analyze a file
node bin/index.js --file receipt.txt
```

Make sure to set your `OPENAI_API_KEY` in your environment or a `.env` file first!
